import { randomBytes } from "node:crypto";
import { Buffer } from "node:buffer";
import { existsSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import * as vscode from "vscode";
import { DemoScopeBackend } from "./demoBackend";
import { PythonScopeBackend } from "./pythonScopeBackend";
import {
  activeInstrumentStateKey,
  registerScopeAgentTools,
} from "./scopeAgentTools";
import type {
  AppliedSettings,
  Channel,
  ChannelWaveform,
  ScopeBackend,
  WaveformData,
} from "./scopeBackend";
import { isDashboardRequest } from "./protocol";
import type { DashboardRequest, DashboardResponse } from "./protocol";

const dashboardCommand = "dsox1102g.openDashboard";

interface DashboardSession {
  context: vscode.ExtensionContext;
  backend: ScopeBackend;
  panel: vscode.WebviewPanel;
  waveformPanel?: vscode.WebviewPanel;
  latestWaveform?: WaveformData;
  waveformTheme: "dark" | "light";
}

export function activate(context: vscode.ExtensionContext): void {
  let agentBackend: ScopeBackend | undefined;
  const getAgentBackend = (): ScopeBackend => {
    agentBackend ??= createBackend(context);
    return agentBackend;
  };
  context.subscriptions.push(
    ...registerScopeAgentTools(context, getAgentBackend),
    vscode.commands.registerCommand(dashboardCommand, async () => {
      try {
        openDashboard(context, createBackend(context));
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        await vscode.window.showErrorMessage(
          `Could not open DSOX1102G dashboard: ${message}`,
        );
      }
    }),
    vscode.window.registerWebviewViewProvider(
      "dsox1102g.scopeView",
      new ScopeToolsViewProvider(),
    ),
    {
      dispose: () => {
        agentBackend?.dispose();
        agentBackend = undefined;
      },
    },
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("dsox1102g.connectionMode")) {
        agentBackend?.dispose();
        agentBackend = undefined;
      }
    }),
  );
}

export function deactivate(): void {}

function openDashboard(
  context: vscode.ExtensionContext,
  backend: ScopeBackend,
): void {
  const panel = vscode.window.createWebviewPanel(
    "dsox1102gDashboard",
    "DSOX1102G Scope",
    vscode.ViewColumn.One,
    {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(context.extensionUri, "media"),
      ],
      retainContextWhenHidden: true,
    },
  );
  const session: DashboardSession = {
    context,
    backend,
    panel,
    waveformTheme: "dark",
  };
  const panelSubscriptions: vscode.Disposable[] = [];

  panel.webview.onDidReceiveMessage(
    (message: unknown) =>
      handleDashboardRequest(session, panel.webview, message),
    undefined,
    panelSubscriptions,
  );
  panel.onDidDispose(
    () => {
      session.waveformPanel?.dispose();
      session.waveformPanel = undefined;
      backend.dispose();
      panelSubscriptions.forEach((subscription) => subscription.dispose());
    },
    undefined,
    panelSubscriptions,
  );
  panel.webview.html = getDashboardHtml(
    panel.webview,
    context.extensionUri,
  );
  context.subscriptions.push(panel);
}

class ScopeToolsViewProvider implements vscode.WebviewViewProvider {
  resolveWebviewView(view: vscode.WebviewView): void {
    view.webview.options = { enableScripts: true };
    view.webview.html = this.getHtml(view.webview);
    view.webview.onDidReceiveMessage(async (message: unknown) => {
      if (
        typeof message === "object" &&
        message !== null &&
        "command" in message &&
        message.command === "openDashboard"
      ) {
        await vscode.commands.executeCommand(dashboardCommand);
      }
    });
  }

  private getHtml(webview: vscode.Webview): string {
    const nonce = randomBytes(16).toString("base64");
    return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'nonce-${nonce}'; script-src 'nonce-${nonce}';">
  <style nonce="${nonce}">
    body { padding: 12px; color: var(--vscode-foreground); font-family: var(--vscode-font-family); }
    p { color: var(--vscode-descriptionForeground); }
    button {
      width: 100%; padding: 6px 10px; border: 0; border-radius: 2px;
      color: var(--vscode-button-foreground); background: var(--vscode-button-background);
      cursor: pointer;
    }
    button:hover { background: var(--vscode-button-hoverBackground); }
  </style>
</head>
<body>
  <h3>DSOX1102G Scope Tools</h3>
  <p>Open the oscilloscope dashboard to view status, measurements, settings, and waveforms.</p>
  <button id="open-dashboard" type="button">Open Scope Dashboard</button>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    document.getElementById("open-dashboard").addEventListener("click", () => {
      vscode.postMessage({ command: "openDashboard" });
    });
  </script>
</body>
</html>`;
  }
}

function createBackend(context: vscode.ExtensionContext): ScopeBackend {
  const configuration = vscode.workspace.getConfiguration("dsox1102g");
  const mode = configuration.get<"demo" | "visa">("connectionMode", "visa");
  if (mode === "demo") {
    return new DemoScopeBackend();
  }

  let commandPath: string;
  let commandArgs: string[];
  let workingDirectory: string;
  let bridgeRuntime: "bundled-exe" | "development-python";
  if (context.extensionMode === vscode.ExtensionMode.Development) {
    ({ commandPath, commandArgs, workingDirectory } =
      createDevelopmentBridge(context, configuration));
    bridgeRuntime = "development-python";
  } else if (process.platform === "win32" && process.arch === "x64") {
    const bridgeDirectory = join(
      context.extensionUri.fsPath,
      "bin",
      "win32-x64",
      "dsox1102g-scope-bridge",
    );
    const executablePath = join(
      bridgeDirectory,
      "dsox1102g-scope-bridge.exe",
    );
    if (existsSync(executablePath)) {
      commandPath = executablePath;
      commandArgs = [];
      workingDirectory = bridgeDirectory;
      bridgeRuntime = "bundled-exe";
    } else {
      throw new Error(
        "The bundled Windows x64 VISA bridge is missing. Reinstall the Extension.",
      );
    }
  } else {
    throw new Error(
      `The VISA bridge is currently packaged for Windows x64 only; ` +
        `this host is ${process.platform}-${process.arch}.`,
    );
  }

  const output = vscode.window.createOutputChannel("DSOX1102G VISA Bridge");
  context.subscriptions.push(output);
  return new PythonScopeBackend(
    commandPath,
    commandArgs,
    workingDirectory,
    bridgeRuntime,
    output,
  );
}

function createDevelopmentBridge(
  context: vscode.ExtensionContext,
  configuration: vscode.WorkspaceConfiguration,
): {
  commandPath: string;
  commandArgs: string[];
  workingDirectory: string;
} {
  const workspacePath =
    vscode.workspace.workspaceFolders?.[0]?.uri.fsPath ??
    context.extensionUri.fsPath;
  const pythonSetting = configuration.get<string>(
    "pythonPath",
    "${workspaceFolder}/../.venv/Scripts/python.exe",
  );
  const bridgeSetting = configuration.get<string>(
    "bridgePath",
    "${extensionPath}/python/scope_bridge.py",
  );
  const pythonPath = resolveConfiguredPath(
    pythonSetting,
    workspacePath,
    context.extensionUri.fsPath,
  );
  const bridgePath = resolveConfiguredPath(
    bridgeSetting,
    workspacePath,
    context.extensionUri.fsPath,
  );
  if (!existsSync(bridgePath)) {
    throw new Error(
      `Development Python bridge was not found at '${bridgePath}'. ` +
        "Compile the Extension or set dsox1102g.bridgePath.",
    );
  }

  return {
    commandPath: pythonPath,
    commandArgs: ["-u", bridgePath],
    workingDirectory: dirname(bridgePath),
  };
}

function resolveConfiguredPath(
  configuredPath: string,
  workspacePath: string,
  extensionPath: string,
): string {
  const expanded = configuredPath
    .replaceAll("${workspaceFolder}", workspacePath)
    .replaceAll("${extensionPath}", extensionPath);
  if (isAbsolute(expanded)) {
    return expanded;
  }
  if (expanded.includes("/") || expanded.includes("\\")) {
    return resolve(workspacePath, expanded);
  }
  return expanded;
}

async function handleDashboardRequest(
  session: DashboardSession,
  webview: vscode.Webview,
  message: unknown,
): Promise<void> {
  if (!isDashboardRequest(message)) {
    return;
  }

  try {
    let data: unknown;
    switch (message.command) {
      case "selectInstrument":
        data = await selectActiveInstrument(
          session.context,
          session.backend,
          message.payload,
        );
        break;
      case "popOutWaveform":
        openWaveformPanel(session);
        data = { poppedOut: true };
        break;
      case "dockWaveform":
        dockWaveformPanel(session, false);
        data = { poppedOut: false };
        break;
      case "setWaveformTheme":
        session.waveformTheme = readWaveformTheme(message.payload);
        await sendWaveformUpdate(session);
        data = { theme: session.waveformTheme };
        break;
      default:
        data = await executeCommand(session.backend, message);
        if (message.command === "fetchWaveform") {
          session.latestWaveform = readWaveform(
            { waveform: data },
            "waveform",
          );
          await sendWaveformUpdate(session);
        }
        break;
    }
    await postResponse(webview, {
      requestId: message.requestId,
      ok: true,
      data,
    });
  } catch (error) {
    await postResponse(webview, {
      requestId: message.requestId,
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

function openWaveformPanel(session: DashboardSession): void {
  if (session.waveformPanel) {
    session.waveformPanel.reveal(vscode.ViewColumn.Beside);
    return;
  }

  const panel = vscode.window.createWebviewPanel(
    "dsox1102gWaveform",
    "DSOX1102G Waveform",
    vscode.ViewColumn.Beside,
    {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(session.context.extensionUri, "media"),
      ],
      retainContextWhenHidden: true,
    },
  );
  session.waveformPanel = panel;
  const panelSubscriptions: vscode.Disposable[] = [];
  panel.webview.onDidReceiveMessage(
    (message: unknown) => {
      if (!isWebviewCommand(message)) {
        return;
      }
      if (message.command === "ready") {
        void sendWaveformUpdate(session);
      } else if (message.command === "dockWaveform") {
        dockWaveformPanel(session, true);
      }
    },
    undefined,
    panelSubscriptions,
  );
  panel.onDidDispose(
    () => {
      if (session.waveformPanel === panel) {
        session.waveformPanel = undefined;
        void session.panel.webview.postMessage({
          type: "waveformPanelState",
          poppedOut: false,
        });
      }
      panelSubscriptions.forEach((subscription) => subscription.dispose());
    },
    undefined,
    panelSubscriptions,
  );
  panel.webview.html = getWaveformHtml(
    panel.webview,
    session.context.extensionUri,
  );
  void session.panel.webview.postMessage({
    type: "waveformPanelState",
    poppedOut: true,
  });
}

function dockWaveformPanel(
  session: DashboardSession,
  revealDashboard: boolean,
): void {
  const panel = session.waveformPanel;
  if (!panel) {
    return;
  }
  session.waveformPanel = undefined;
  panel.dispose();
  void session.panel.webview.postMessage({
    type: "waveformPanelState",
    poppedOut: false,
  });
  if (revealDashboard) {
    session.panel.reveal();
  }
}

async function sendWaveformUpdate(
  session: DashboardSession,
): Promise<void> {
  if (!session.waveformPanel) {
    return;
  }
  await session.waveformPanel.webview.postMessage({
    type: "waveformUpdate",
    waveform: session.latestWaveform,
    theme: session.waveformTheme,
    origin: session.backend.mode === "demo" ? "simulated data" : "instrument",
  });
}

function readWaveformTheme(
  payload: Record<string, unknown> | undefined,
): "dark" | "light" {
  const theme = readString(payload ?? {}, "theme");
  if (theme !== "dark" && theme !== "light") {
    throw new Error("Waveform background must be dark or light.");
  }
  return theme;
}

function isWebviewCommand(
  value: unknown,
): value is { command: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "command" in value &&
    typeof value.command === "string"
  );
}

async function selectActiveInstrument(
  context: vscode.ExtensionContext,
  backend: ScopeBackend,
  payload: Record<string, unknown> | undefined,
): Promise<{ selected: boolean }> {
  const resource = payload?.resource;
  if (typeof resource !== "string") {
    throw new Error("Missing or invalid 'resource'.");
  }
  if (!resource) {
    await context.workspaceState.update(activeInstrumentStateKey, undefined);
    return { selected: false };
  }
  const backendName = readString(payload ?? {}, "backend");
  await context.workspaceState.update(activeInstrumentStateKey, {
    mode: backend.mode,
    backend: backendName,
    resource,
  });
  return { selected: true };
}

async function executeCommand(
  backend: ScopeBackend,
  request: DashboardRequest,
): Promise<unknown> {
  const payload = request.payload ?? {};
  switch (request.command) {
    case "initialize":
      return {
        backendLabel: backend.label,
        mode: backend.mode,
        bridgeRuntime: backend.bridgeRuntime,
      };
    case "listBackends":
      return backend.listBackends();
    case "listResources":
      return backend.listResources(readString(payload, "backend"));
    case "readStatus":
      return backend.readStatus(
        readString(payload, "backend"),
        readString(payload, "resource"),
      );
    case "setAcquisitionState":
      await backend.setAcquisitionState(
        readString(payload, "backend"),
        readString(payload, "resource"),
        readAcquisitionAction(payload, "action"),
      );
      return { accepted: true };
    case "readTriggerSettings":
      return backend.readTriggerSettings(
        readString(payload, "backend"),
        readString(payload, "resource"),
      );
    case "applyTriggerSettings":
      return backend.applyTriggerSettings(
        readString(payload, "backend"),
        readString(payload, "resource"),
        readChannel(payload, "source"),
        readTriggerSlope(payload, "slope"),
        readFiniteNumber(payload, "level"),
      );
    case "readMeasurements":
      return backend.readMeasurements(
        readString(payload, "backend"),
        readString(payload, "resource"),
        readChannel(payload, "channel"),
      );
    case "readSettings":
      return backend.readSettings(
        readString(payload, "backend"),
        readString(payload, "resource"),
        readChannel(payload, "channel"),
      );
    case "applySettings":
      return backend.applySettings(
        readString(payload, "backend"),
        readString(payload, "resource"),
        readChannel(payload, "channel"),
        readPositiveNumber(payload, "channelScale"),
        readPositiveNumber(payload, "timebaseScale"),
      );
    case "fetchWaveform":
      return backend.fetchWaveform(
        readString(payload, "backend"),
        readString(payload, "resource"),
        readChannels(payload, "channels"),
      );
    case "saveWaveform":
      return saveWaveform(readWaveform(payload, "waveform"));
    case "captureScreen":
      return captureScreen(
        backend,
        readString(payload, "backend"),
        readString(payload, "resource"),
      );
    default:
      throw new Error(`Unsupported dashboard command: ${request.command}`);
  }
}

function readString(
  payload: Record<string, unknown>,
  key: string,
): string {
  const value = payload[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Missing or invalid '${key}'.`);
  }
  return value;
}

function readPositiveNumber(
  payload: Record<string, unknown>,
  key: string,
): number {
  const value = payload[key];
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`${key} must be a positive finite number.`);
  }
  return parsed;
}

function readAcquisitionAction(
  payload: Record<string, unknown>,
  key: string,
): "run" | "stop" | "single" {
  const value = readString(payload, key);
  if (value !== "run" && value !== "stop" && value !== "single") {
    throw new Error("Acquisition action must be run, stop, or single.");
  }
  return value;
}

function readTriggerSlope(
  payload: Record<string, unknown>,
  key: string,
): "positive" | "negative" {
  const value = readString(payload, key);
  if (value !== "positive" && value !== "negative") {
    throw new Error("Trigger slope must be positive or negative.");
  }
  return value;
}

function readFiniteNumber(
  payload: Record<string, unknown>,
  key: string,
): number {
  const value = payload[key];
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Field '${key}' must be a finite number.`);
  }
  return value;
}

function readChannel(
  payload: Record<string, unknown>,
  key: string,
): Channel {
  const value = readString(payload, key);
  if (value !== "1" && value !== "2") {
    throw new Error("Channel must be '1' or '2'.");
  }
  return value;
}

function readChannels(
  payload: Record<string, unknown>,
  key: string,
): Channel[] {
  const value = payload[key];
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error("At least one waveform channel must be selected.");
  }
  return value.map((channel) => {
    if (
      typeof channel !== "string" ||
      (channel !== "1" && channel !== "2")
    ) {
      throw new Error("Channel must be '1' or '2'.");
    }
    return channel;
  });
}

async function saveWaveform(
  waveform: WaveformData,
): Promise<{ saved: boolean; fileName?: string }> {
  const defaultUri = vscode.workspace.workspaceFolders?.[0]?.uri;
  const saveUri = await vscode.window.showSaveDialog({
    defaultUri: defaultUri
      ? vscode.Uri.joinPath(defaultUri, "waveform.csv")
      : undefined,
    filters: {
      "CSV files": ["csv"],
    },
    saveLabel: "Save waveform CSV",
  });
  if (!saveUri) {
    return { saved: false };
  }

  await vscode.workspace.fs.writeFile(
    saveUri,
    Buffer.from(waveformToCsv(waveform), "utf8"),
  );
  return {
    saved: true,
    fileName: saveUri.fsPath,
  };
}

async function captureScreen(
  backend: ScopeBackend,
  backendName: string,
  resource: string,
): Promise<{ saved: boolean; fileName?: string }> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const defaultUri = vscode.workspace.workspaceFolders?.[0]?.uri;
  const saveUri = await vscode.window.showSaveDialog({
    defaultUri: defaultUri
      ? vscode.Uri.joinPath(
          defaultUri,
          `DSOX1102G-screen-${timestamp}.png`,
        )
      : undefined,
    filters: { "PNG images": ["png"] },
    saveLabel: "Capture oscilloscope screen",
  });
  if (!saveUri) {
    return { saved: false };
  }

  const imageBase64 = await backend.captureScreen(backendName, resource);
  const imageBytes = decodePngImage(imageBase64);
  const targetUri = saveUri.fsPath.toLowerCase().endsWith(".png")
    ? saveUri
    : vscode.Uri.file(`${saveUri.fsPath}.png`);
  await vscode.workspace.fs.writeFile(targetUri, imageBytes);
  return { saved: true, fileName: targetUri.fsPath };
}

function decodePngImage(imageBase64: string): Uint8Array {
  if (
    !imageBase64 ||
    imageBase64.length % 4 !== 0 ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(imageBase64)
  ) {
    throw new Error("The VISA bridge returned invalid PNG image data.");
  }
  const imageBytes = Buffer.from(imageBase64, "base64");
  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (
    imageBytes.toString("base64") !== imageBase64 ||
    imageBytes.length < pngSignature.length ||
    !imageBytes.subarray(0, pngSignature.length).equals(pngSignature)
  ) {
    throw new Error("The oscilloscope did not return a valid PNG image.");
  }
  return imageBytes;
}

function waveformToCsv(waveform: WaveformData): string {
  const channels: Array<{ channel: Channel; data: ChannelWaveform }> = [];
  for (const channel of ["1", "2"] as const) {
    const data = waveform.channels[channel];
    if (data) {
      channels.push({ channel, data });
    }
  }
  if (channels.length === 0) {
    throw new Error("There is no waveform data to save.");
  }

  const firstChannel = channels[0].data;
  const headers = [
    "Time (s)",
    ...channels.map(({ channel }) => `Channel ${channel} Voltage (V)`),
  ];
  const rows = [headers.join(",")];
  for (let index = 0; index < firstChannel.times.length; index += 1) {
    rows.push(
      [
        firstChannel.times[index],
        ...channels.map(({ data }) => data.volts[index] ?? ""),
      ].join(","),
    );
  }
  return `${rows.join("\r\n")}\r\n`;
}

function readWaveform(
  payload: Record<string, unknown>,
  key: string,
): WaveformData {
  const value = payload[key];
  if (typeof value !== "object" || value === null) {
    throw new Error("Invalid waveform data.");
  }
  const candidate = value as Partial<WaveformData>;
  if (
    typeof candidate.channels !== "object" ||
    candidate.channels === null ||
    typeof candidate.timebaseScale !== "number" ||
    !Number.isFinite(candidate.timebaseScale) ||
    typeof candidate.timePosition !== "number" ||
    !Number.isFinite(candidate.timePosition)
  ) {
    throw new Error("Invalid waveform data.");
  }

  const channels: Partial<Record<Channel, ChannelWaveform>> = {};
  for (const channel of ["1", "2"] as const) {
    const data = candidate.channels[channel];
    if (data === undefined) {
      continue;
    }
    if (
      typeof data !== "object" ||
      data === null ||
      !Array.isArray(data.times) ||
      !Array.isArray(data.volts) ||
      data.times.length !== data.volts.length ||
      !data.times.every(Number.isFinite) ||
      !data.volts.every(Number.isFinite) ||
      typeof data.scale !== "number" ||
      !Number.isFinite(data.scale) ||
      typeof data.offset !== "number" ||
      !Number.isFinite(data.offset)
    ) {
      throw new Error("Invalid waveform channel data.");
    }
    channels[channel] = data;
  }
  if (Object.keys(channels).length === 0) {
    throw new Error("There is no waveform data to save.");
  }
  return {
    channels,
    timebaseScale: candidate.timebaseScale,
    timePosition: candidate.timePosition,
  };
}

function getDashboardHtml(
  webview: vscode.Webview,
  extensionUri: vscode.Uri,
): string {
  const nonce = randomBytes(16).toString("base64");
  const chartScriptUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "waveformChart.js"),
  );
  const scriptUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "dashboard.js"),
  );
  const styleUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "dashboard.css"),
  );
  const csp = [
    "default-src 'none'",
    `style-src ${webview.cspSource}`,
    `script-src 'nonce-${nonce}'`,
    `img-src ${webview.cspSource} data:`,
  ].join("; ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="${styleUri}">
  <title>DSOX1102G Scope</title>
</head>
<body>
  <main class="app-shell">
    <header class="topbar">
      <div class="brand"><div class="brand-mark" aria-hidden="true">S</div><div><div class="eyebrow">TEST &amp; MEASUREMENT</div><h1>DSOX1102G <span class="model">OSCILLOSCOPE</span></h1></div></div>
      <div class="header-session"><span class="mode-badge"><span class="mode-dot"></span><span id="mode-label">SIMULATED DEMO</span></span><span id="connection-status" class="connection-state"><span class="state-dot"></span>Connecting</span></div>
    </header>
    <section class="connection-bar" aria-label="Instrument connection">
      <span class="connection-label">INSTRUMENT</span><label class="sr-only" for="backend-select">Backend</label><select id="backend-select" aria-label="VISA backend"><option value="">Loading</option></select>
      <label class="sr-only" for="resource-select">Instrument resource</label><select id="resource-select" aria-label="Instrument resource"></select>
      <button id="refresh-resources" class="button secondary icon-button" aria-label="Refresh resources" title="Refresh resources">&#8635;</button><span id="connection-notice" class="connection-notice">Loading instrument backend</span>
    </section>
    <section class="transport-bar" aria-label="Acquisition controls">
      <div class="transport-actions"><button id="acq-run" class="button run-button" type="button">&#9654; <span>Run</span></button><button id="acq-stop" class="button secondary" type="button">&#9632; <span>Stop</span></button><button id="acq-single" class="button secondary" type="button">&#9673; <span>Single</span></button></div>
      <div class="transport-meta"><span id="acquisition-indicator" class="live-indicator unknown"></span><span id="acquisition-state">Acquisition state unknown</span><span class="meta-divider"></span><span>Timebase <strong id="status-timebase">&mdash;</strong> <small>s/div</small></span></div>
    </section>
    <main id="panel-waveform" class="workbench">
      <section class="scope-main" aria-label="Waveform and measurements">
        <article class="plot-card" id="plot-card">
          <div class="plot-toolbar"><div><div class="eyebrow">LIVE SIGNAL VIEW</div><h2>Waveform</h2></div><div class="wave-controls">
            <label class="compact-field"><span>Display</span><select id="waveform-channel"><option value="1">CH1</option><option value="2">CH2</option><option value="both" selected>Both</option></select></label><button id="waveform-theme-toggle" class="button secondary" type="button" aria-pressed="true" title="Switch to white background">Background: Black</button>
            <button id="fetch-waveform" class="button primary">Fetch</button><button id="toggle-live" class="button secondary">Start live</button><button id="save-waveform" class="button secondary" disabled>Save CSV</button><button id="capture-screen" class="button secondary" title="Requires a physical VISA oscilloscope">Capture screen</button><button id="waveform-view-toggle" class="button secondary" type="button">Pop Out</button>
          </div></div>
          <canvas id="waveform-canvas" aria-label="Oscilloscope waveform chart"></canvas>
          <div class="plot-legend"><span><i class="legend-dot ch1"></i>CH1</span><span><i class="legend-dot ch2"></i>CH2</span><span id="waveform-info">No waveform loaded.</span></div>
        </article>
        <div id="waveform-popout-notice" class="plot-card waveform-popout-notice" hidden>Waveform is open in another editor. Fetch and live updates are still controlled from this dashboard.</div>
        <section class="measurement-dock" aria-label="Measurements">
          <div class="dock-heading"><div><div class="eyebrow">AUTOMATIC MEASUREMENTS</div><h2>Measurements</h2></div><div class="measurement-actions"><label class="compact-field"><span>Source</span><select id="measurement-channel"><option value="1">CH1</option><option value="2">CH2</option></select></label><button id="read-measurements" class="button secondary">Read measurements</button></div></div>
          <div class="measurement-grid"><article class="measure-tile accent-yellow"><span class="metric-label">PEAK-TO-PEAK</span><strong id="measurement-vpp">&mdash;</strong><span class="metric-unit">V</span></article><article class="measure-tile accent-blue"><span class="metric-label">FREQUENCY</span><strong id="measurement-frequency">&mdash;</strong><span class="metric-unit">Hz</span></article><article class="measure-tile preview-tile"><span class="metric-label">PERIOD</span><strong>&mdash;</strong><span class="metric-unit">s &middot; planned</span></article><article class="measure-tile preview-tile"><span class="metric-label">RMS</span><strong>&mdash;</strong><span class="metric-unit">V &middot; planned</span></article></div>
          <p id="measurement-hint" class="dock-hint">Select a channel and read the available measurements.</p>
        </section>
        <details class="instrument-details"><summary>Instrument status and diagnostics</summary><div class="diagnostic-content"><button id="read-status" class="button secondary">Read status</button><div class="diagnostic-grid">
          <div><span class="detail-label">CH1 scale</span><strong id="status-ch1">&mdash;</strong><small>V/div</small></div><div><span class="detail-label">CH2 scale</span><strong id="status-ch2">&mdash;</strong><small>V/div</small></div><div><span class="detail-label">Identity</span><strong id="status-idn">Read status to inspect the instrument.</strong></div><div><span class="detail-label">Error queue</span><strong id="status-error">&mdash;</strong></div>
        </div></div></details>
      </section>
      <aside class="control-rail" aria-label="Scope controls">
        <section class="rail-panel channel-panel"><div class="rail-heading"><div><div class="eyebrow">INPUTS</div><h2>Channels</h2></div><span class="preview-tag">PREVIEW</span></div>
          <article class="channel-card ch1-card"><div class="channel-heading"><span class="channel-swatch ch1-swatch"></span><strong>CH1</strong><label class="switch-preview"><input type="checkbox" checked disabled aria-label="CH1 display preview"><span></span></label></div><div class="channel-summary"><span>Vertical scale</span><strong id="channel-preview-ch1">&mdash; V/div</strong></div><div class="channel-fields"><label>Coupling<select disabled><option>DC</option></select></label><label>Probe<select disabled><option>1&times;</option><option>10&times;</option></select></label></div></article>
          <article class="channel-card ch2-card"><div class="channel-heading"><span class="channel-swatch ch2-swatch"></span><strong>CH2</strong><label class="switch-preview"><input type="checkbox" checked disabled aria-label="CH2 display preview"><span></span></label></div><div class="channel-summary"><span>Vertical scale</span><strong id="channel-preview-ch2">&mdash; V/div</strong></div><div class="channel-fields"><label>Coupling<select disabled><option>DC</option></select></label><label>Probe<select disabled><option>1&times;</option><option>10&times;</option></select></label></div></article>
          <div class="scale-editor"><div class="subheading">Scale controls <span>Available now</span></div><label class="field"><span>Channel</span><select id="settings-channel"><option value="1">CH1</option><option value="2">CH2</option></select></label><label class="field"><span>Vertical scale <small>V/div</small></span><input id="channel-scale" type="number" min="0.000001" step="any" value="5"></label><label class="field"><span>Horizontal scale <small>s/div</small></span><input id="timebase-scale" type="number" min="0.000001" step="any" value="0.0001"></label><div class="scale-actions"><button id="read-settings" class="button secondary">Read</button><button id="apply-settings" class="button primary">Apply</button></div><p id="settings-warning" class="warning-note">Applying scale changes the selected instrument.</p></div>
        </section>
        <section class="rail-panel"><div class="rail-heading"><div><div class="eyebrow">EDGE TRIGGER</div><h2>Trigger</h2></div></div><div class="field-row"><label class="field"><span>Source</span><select id="trigger-source"><option value="1">CH1</option><option value="2">CH2</option></select></label><label class="field"><span>Slope</span><select id="trigger-slope"><option value="positive">Rising</option><option value="negative">Falling</option></select></label></div><label class="field"><span>Level <small>V</small></span><input id="trigger-level" type="number" step="any" value="0"></label><div class="trigger-actions"><button id="read-trigger" class="button secondary">Read</button><button id="apply-trigger" class="button primary">Apply trigger</button></div><p class="rail-note">Applying these settings selects edge trigger mode on the instrument.</p></section>
        <section class="rail-panel acquire-panel"><div class="rail-heading"><div><div class="eyebrow">SAMPLE PROCESSING</div><h2>Acquire</h2></div><span class="preview-tag">PLANNED</span></div><label class="field"><span>Acquisition type</span><select disabled><option>Normal</option><option>Average</option><option>Peak detect</option></select></label><label class="field"><span>Average count</span><select disabled><option>16</option><option>32</option><option>64</option></select></label><p class="rail-note">Average count becomes available when Average is selected.</p></section>
      </aside>
    </main>
    <footer class="statusbar"><span id="status-message">Ready &middot; simulated demo</span><span>DSOX1102G Scope Tools</span></footer>

  <dialog id="settings-confirm">
    <form method="dialog" class="confirm-content">
      <div class="eyebrow">CONFIRM CHANGE</div>
      <h2>Apply oscilloscope settings?</h2>
      <p id="confirmation-text"></p>
      <div class="dialog-actions">
        <button id="cancel-settings" class="button secondary" value="cancel">Cancel</button>
        <button id="confirm-settings" class="button primary" value="confirm">Apply settings</button>
      </div>
    </form>
  </dialog>
  <script nonce="${nonce}" src="${chartScriptUri}"></script>
  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
}

function getWaveformHtml(
  webview: vscode.Webview,
  extensionUri: vscode.Uri,
): string {
  const nonce = randomBytes(16).toString("base64");
  const chartScriptUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "waveformChart.js"),
  );
  const scriptUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "waveformView.js"),
  );
  const styleUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "waveformView.css"),
  );
  const csp = [
    "default-src 'none'",
    `style-src ${webview.cspSource}`,
    `script-src 'nonce-${nonce}'`,
  ].join("; ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="${styleUri}">
  <title>DSOX1102G Waveform</title>
</head>
<body>
  <main class="waveform-shell">
    <header class="waveform-header">
      <div>
        <div class="eyebrow">DSOX1102G · ACQUISITION</div>
        <h1>Waveform</h1>
      </div>
      <button id="dock-waveform" type="button">Dock</button>
    </header>
    <div id="waveform-status" role="status">Waiting for waveform data. Fetch a waveform from the dashboard.</div>
    <canvas id="waveform-canvas" aria-label="Oscilloscope waveform chart"></canvas>
    <div class="waveform-legend">
      <span><i class="legend-dot ch1"></i>CH1</span>
      <span><i class="legend-dot ch2"></i>CH2</span>
      <span id="waveform-info">No waveform loaded.</span>
    </div>
  </main>
  <script nonce="${nonce}" src="${chartScriptUri}"></script>
  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
}

async function postResponse(
  webview: vscode.Webview,
  response: DashboardResponse,
): Promise<void> {
  await webview.postMessage(response);
}
