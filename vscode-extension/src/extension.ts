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
  const session: DashboardSession = { context, backend, panel };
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
    origin: session.backend.mode === "demo" ? "simulated data" : "instrument",
  });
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
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">S</div>
        <div>
          <div class="eyebrow">TEST &amp; MEASUREMENT</div>
          <h1>Scope Tools <span class="model">DSOX1102G</span></h1>
        </div>
      </div>
      <div class="mode-badge"><span class="mode-dot"></span><span id="mode-label">SIMULATED DEMO</span></div>
    </header>

    <section class="connection-card" aria-label="Instrument connection">
      <div class="connection-heading">
        <div>
          <div class="eyebrow">INSTRUMENT SESSION</div>
          <h2>Connection</h2>
        </div>
        <span id="connection-status" class="connection-state"><span class="state-dot"></span>Connecting…</span>
      </div>
      <div class="connection-controls">
        <label class="field">
          <span>Backend</span>
          <select id="backend-select">
            <option value="">Loading…</option>
          </select>
        </label>
        <label class="field resource-field">
          <span>Instrument</span>
          <select id="resource-select" aria-label="Instrument resource"></select>
        </label>
        <button id="refresh-resources" class="button secondary">Refresh</button>
      </div>
      <p id="connection-notice" class="demo-notice">Loading instrument backend…</p>
    </section>

    <nav class="tabs" role="tablist" aria-label="Scope dashboard sections">
      <button class="tab active" role="tab" aria-selected="true" data-tab="status">Overview</button>
      <button class="tab" role="tab" aria-selected="false" data-tab="measurements">Measurements</button>
      <button class="tab" role="tab" aria-selected="false" data-tab="settings">Settings</button>
      <button class="tab" role="tab" aria-selected="false" data-tab="waveform">Waveform</button>
    </nav>

    <section id="panel-status" class="tab-panel" role="tabpanel">
      <div class="section-heading">
        <div><div class="eyebrow">LIVE INSTRUMENT SNAPSHOT</div><h2>Overview</h2></div>
        <button id="read-status" class="button primary">Read status</button>
      </div>
      <div class="status-grid">
        <article class="metric-card"><span class="metric-label">CH1 SCALE</span><strong id="status-ch1">—</strong><span class="metric-unit">V / div</span></article>
        <article class="metric-card"><span class="metric-label">CH2 SCALE</span><strong id="status-ch2">—</strong><span class="metric-unit">V / div</span></article>
        <article class="metric-card"><span class="metric-label">TIMEBASE</span><strong id="status-timebase">—</strong><span class="metric-unit">s / div</span></article>
      </div>
      <article class="detail-card">
        <div class="detail-label">Instrument identity</div><div id="status-idn" class="detail-value muted">Read status to inspect the instrument.</div>
        <div class="detail-divider"></div>
        <div class="detail-label">Error queue</div><div id="status-error" class="detail-value muted">—</div>
      </article>
    </section>

    <section id="panel-measurements" class="tab-panel" role="tabpanel" hidden>
      <div class="section-heading">
        <div><div class="eyebrow">AUTOMATIC MEASUREMENTS</div><h2>Measurements</h2></div>
        <label class="compact-field"><span>Channel</span><select id="measurement-channel"><option value="1">CH1</option><option value="2">CH2</option></select></label>
      </div>
      <div class="measurement-grid">
        <article class="metric-card accent-yellow"><span class="metric-label">PEAK-TO-PEAK</span><strong id="measurement-vpp">—</strong><span class="metric-unit">V</span></article>
        <article class="metric-card accent-blue"><span class="metric-label">FREQUENCY</span><strong id="measurement-frequency">—</strong><span class="metric-unit">Hz</span></article>
      </div>
      <div class="action-row"><button id="read-measurements" class="button primary">Measure Vpp and frequency</button><span id="measurement-hint" class="muted">Select a backend and instrument to begin.</span></div>
    </section>

    <section id="panel-settings" class="tab-panel" role="tabpanel" hidden>
      <div class="section-heading"><div><div class="eyebrow">HORIZONTAL &amp; VERTICAL SCALE</div><h2>Settings</h2></div></div>
      <div class="settings-card">
        <label class="field"><span>Channel</span><select id="settings-channel"><option value="1">CH1</option><option value="2">CH2</option></select></label>
        <label class="field"><span>Channel scale <small>V / div</small></span><input id="channel-scale" type="number" min="0.000001" step="any" value="5"></label>
        <label class="field"><span>Timebase scale <small>s / div</small></span><input id="timebase-scale" type="number" min="0.000001" step="any" value="0.0001"></label>
        <div class="settings-actions">
          <button id="read-settings" class="button secondary">Read current settings</button>
          <button id="apply-settings" class="button primary">Apply settings</button>
        </div>
        <p id="settings-warning" class="warning-note"><span aria-hidden="true">!</span> Applying settings changes the selected instrument.</p>
      </div>
    </section>

    <section id="panel-waveform" class="tab-panel" role="tabpanel" hidden>
      <div class="section-heading">
        <div><div class="eyebrow">ACQUISITION</div><h2>Waveform</h2></div>
        <div class="wave-controls">
          <label class="compact-field"><span>Channel</span><select id="waveform-channel"><option value="1">CH1</option><option value="2">CH2</option><option value="both">Both</option></select></label>
          <button id="fetch-waveform" class="button primary">Fetch waveform</button>
          <button id="toggle-live" class="button secondary">Start live</button>
          <button id="save-waveform" class="button secondary" disabled>Save CSV</button>
          <button id="waveform-view-toggle" class="button secondary" type="button">Pop Out</button>
        </div>
      </div>
      <div id="waveform-popout-notice" class="plot-card waveform-popout-notice" hidden>
        Waveform is open in another editor. Fetch and live updates are still controlled from this dashboard.
      </div>
      <div id="plot-card" class="plot-card">
        <canvas id="waveform-canvas" aria-label="Oscilloscope waveform chart"></canvas>
        <div class="plot-legend"><span><i class="legend-dot ch1"></i>CH1</span><span><i class="legend-dot ch2"></i>CH2</span><span id="waveform-info">No waveform loaded.</span></div>
      </div>
    </section>

    <footer class="statusbar"><span id="status-message">Ready · simulated demo</span><span>DSOX1102G Scope Tools</span></footer>
    <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>
  </main>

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
