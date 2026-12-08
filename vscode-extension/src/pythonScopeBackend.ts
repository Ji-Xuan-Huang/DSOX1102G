import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import { createInterface, type Interface as ReadlineInterface } from "node:readline";
import type { OutputChannel } from "vscode";
import type {
  AppliedSettings,
  Channel,
  ChannelWaveform,
  ScopeBackend,
  ScopeMeasurements,
  ScopeResource,
  ScopeSettings,
  ScopeStatus,
  TriggerSettings,
  WaveformData,
} from "./scopeBackend";

interface PendingRequest {
  resolve(value: unknown): void;
  reject(error: Error): void;
  timeout: NodeJS.Timeout;
}

interface BridgeResponse {
  requestId: string;
  ok: boolean;
  data?: unknown;
  error?: string;
}

export class PythonScopeBackend implements ScopeBackend {
  readonly label = "PyVISA · Physical instrument";
  readonly mode = "visa" as const;

  private child: ChildProcessWithoutNullStreams | undefined;
  private reader: ReadlineInterface | undefined;
  private readonly pending = new Map<string, PendingRequest>();
  private requestSequence = 0;
  private disposed = false;

  constructor(
    private readonly commandPath: string,
    private readonly commandArgs: string[],
    private readonly workingDirectory: string,
    readonly bridgeRuntime: "bundled-exe" | "development-python",
    private readonly output: OutputChannel,
  ) {}

  async listBackends(): Promise<string[]> {
    const data = await this.request("list_backends");
    if (!Array.isArray(data) || !data.every((item) => typeof item === "string")) {
      throw new Error("VISA bridge returned an invalid backend list.");
    }
    return data;
  }

  async listResources(backend: string): Promise<ScopeResource[]> {
    const data = asRecord(
      await this.request("list_resources", { backend }),
      "VISA resources",
    );
    const library = asString(data.library, "VISA library");
    if (!Array.isArray(data.resources)) {
      throw new Error("VISA bridge returned an invalid VISA resource list.");
    }
    return data.resources.map((resource) => {
      const address = asString(resource, "VISA resource");
      return { address, label: address, library };
    });
  }

  async readStatus(backend: string, resource: string): Promise<ScopeStatus> {
    const data = asRecord(
      await this.request("read_status", { backend, resource }),
      "scope status",
    );
    return {
      instrumentId: resource,
      channel1Scale: asString(data.channel_1_scale, "channel 1 scale"),
      channel2Scale: asString(data.channel_2_scale, "channel 2 scale"),
      timebaseScale: asString(data.timebase_scale, "timebase scale"),
      instrumentError: asString(data.instrument_error, "instrument error"),
    };
  }

  async setAcquisitionState(
    backend: string,
    resource: string,
    action: "run" | "stop" | "single",
  ): Promise<void> {
    await this.request("set_acquisition_state", { backend, resource, action });
  }

  async readTriggerSettings(backend: string, resource: string): Promise<TriggerSettings> {
    const data = asRecord(
      await this.request("read_trigger_settings", { backend, resource }),
      "trigger settings",
    );
    return parseTriggerSettings(data);
  }

  async applyTriggerSettings(
    backend: string,
    resource: string,
    source: Channel,
    slope: "positive" | "negative",
    level: number,
  ): Promise<TriggerSettings> {
    const data = asRecord(
      await this.request("apply_trigger_settings", {
        backend,
        resource,
        source,
        slope,
        level,
      }),
      "applied trigger settings",
    );
    return parseTriggerSettings(data);
  }

  async readMeasurements(
    backend: string,
    resource: string,
    channel: Channel,
  ): Promise<ScopeMeasurements> {
    const data = asRecord(
      await this.request("read_measurements", { backend, resource, channel }),
      "measurements",
    );
    return {
      vpp: asString(data.vpp, "Vpp"),
      frequency: asString(data.frequency, "frequency"),
    };
  }

  async readSettings(
    backend: string,
    resource: string,
    channel: Channel,
  ): Promise<ScopeSettings> {
    const data = asRecord(
      await this.request("read_settings", { backend, resource, channel }),
      "scope settings",
    );
    return {
      channelScale: asString(data.channel_scale, "channel scale"),
      timebaseScale: asString(data.timebase_scale, "timebase scale"),
    };
  }

  async applySettings(
    backend: string,
    resource: string,
    channel: Channel,
    channelScale: number,
    timebaseScale: number,
  ): Promise<AppliedSettings> {
    const data = asRecord(
      await this.request("apply_settings", {
        backend,
        resource,
        channel,
        channelScale,
        timebaseScale,
      }),
      "applied settings",
    );
    const settings = asRecord(data.settings, "settings");
    return {
      settings: {
        channelScale: asString(settings.channel_scale, "channel scale"),
        timebaseScale: asString(settings.timebase_scale, "timebase scale"),
      },
      instrumentError: asString(data.instrument_error, "instrument error"),
    };
  }

  async fetchWaveform(
    backend: string,
    resource: string,
    channels: Channel[],
  ): Promise<WaveformData> {
    const data = asRecord(
      await this.request("fetch_waveform", { backend, resource, channels }),
      "waveform",
    );
    const rawChannels = asRecord(data.channels, "waveform channels");
    const parsedChannels: Partial<Record<Channel, ChannelWaveform>> = {};
    for (const channel of ["1", "2"] as const) {
      const raw = rawChannels[channel];
      if (raw === undefined) {
        continue;
      }
      const channelData = asRecord(raw, `channel ${channel} waveform`);
      parsedChannels[channel] = {
        times: asNumberArray(channelData.times, "waveform times"),
        volts: asNumberArray(channelData.volts, "waveform voltages"),
        scale: asNumber(channelData.scale, "channel scale"),
        offset: asNumber(channelData.offset, "channel offset"),
      };
      if (parsedChannels[channel].times.length !== parsedChannels[channel].volts.length) {
        throw new Error(`VISA bridge returned mismatched channel ${channel} waveform arrays.`);
      }
    }

    return {
      channels: parsedChannels,
      timebaseScale: asNumber(data.timebase_scale, "timebase scale"),
      timePosition: asNumber(data.time_position, "time position"),
    };
  }

  async captureScreen(backend: string, resource: string): Promise<string> {
    const data = asRecord(
      await this.request("capture_screen", { backend, resource }),
      "screen capture",
    );
    return asString(data.image_base64, "screen image data");
  }

  dispose(): void {
    this.disposed = true;
    this.failAll(new Error("VISA bridge was closed."));
    this.reader?.close();
    this.reader = undefined;

    const child = this.child;
    this.child = undefined;
    if (!child || child.killed) {
      return;
    }

    child.stdin.end();
    const killTimer = setTimeout(() => {
      if (!child.killed) {
        child.kill();
      }
    }, 1500);
    killTimer.unref();
  }

  private request(
    command: string,
    payload: Record<string, unknown> = {},
  ): Promise<unknown> {
    return new Promise((resolve, reject) => {
      if (this.disposed) {
        reject(new Error("VISA bridge has been disposed."));
        return;
      }
      try {
        this.ensureStarted();
      } catch (error) {
        reject(toError(error));
        return;
      }
      const child = this.child;
      if (!child || child.killed) {
        reject(new Error("VISA bridge process is not running."));
        return;
      }

      const requestId = `vscode-${++this.requestSequence}`;
      const timeout = setTimeout(() => {
        this.pending.delete(requestId);
        reject(new Error(`VISA bridge timed out while running '${command}'.`));
      }, 30000);
      this.pending.set(requestId, { resolve, reject, timeout });
      child.stdin.write(
        `${JSON.stringify({ requestId, command, payload })}\n`,
        "utf8",
        (error) => {
          if (error) {
            this.rejectRequest(requestId, error);
          }
        },
      );
    });
  }

  private ensureStarted(): void {
    if (this.child && !this.child.killed) {
      return;
    }
    if (this.disposed) {
      throw new Error("VISA bridge has been disposed.");
    }

    const child = spawn(
      this.commandPath,
      this.commandArgs,
      {
        cwd: this.workingDirectory,
        windowsHide: true,
        stdio: ["pipe", "pipe", "pipe"],
      },
    );
    this.child = child;
    this.reader = createInterface({ input: child.stdout });
    this.reader.on("line", (line) => this.handleLine(line));
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk: string) => {
      this.output.append(chunk);
    });
    child.on("error", (error) => {
      this.output.appendLine(`Failed to start VISA bridge: ${error.message}`);
      this.failAll(
        new Error(
          `Could not start VISA bridge using '${this.commandPath}'. ` +
            "Check that the bridge executable and its bundled files are present.",
        ),
      );
      if (this.child === child) {
        this.child = undefined;
      }
    });
    child.on("exit", (code, signal) => {
      if (this.child === child) {
        this.child = undefined;
      }
      this.reader?.close();
      this.reader = undefined;
      if (this.pending.size > 0) {
        this.failAll(
          new Error(
            `VISA bridge exited (code ${code ?? "unknown"}, ` +
              `signal ${signal ?? "none"}). Check the VISA Bridge output.`,
          ),
        );
      }
    });
  }

  private handleLine(line: string): void {
    let response: unknown;
    try {
      response = JSON.parse(line);
    } catch (error) {
      this.output.appendLine(
        `Invalid JSON from VISA bridge: ${toError(error).message}`,
      );
      this.failAll(new Error("VISA bridge returned invalid JSON."));
      this.child?.kill();
      return;
    }

    if (!isBridgeResponse(response)) {
      this.output.appendLine("VISA bridge returned an invalid response shape.");
      this.failAll(new Error("VISA bridge returned an invalid response."));
      this.child?.kill();
      return;
    }
    const pending = this.pending.get(response.requestId);
    if (!pending) {
      this.output.appendLine(
        `VISA bridge returned an unknown request ID: ${response.requestId}`,
      );
      return;
    }
    this.pending.delete(response.requestId);
    clearTimeout(pending.timeout);
    if (response.ok) {
      pending.resolve(response.data);
    } else {
      pending.reject(
        new Error(response.error || "VISA bridge operation failed."),
      );
    }
  }

  private rejectRequest(requestId: string, error: Error): void {
    const pending = this.pending.get(requestId);
    if (!pending) {
      return;
    }
    this.pending.delete(requestId);
    clearTimeout(pending.timeout);
    pending.reject(error);
  }

  private failAll(error: Error): void {
    for (const [requestId, pending] of this.pending) {
      this.pending.delete(requestId);
      clearTimeout(pending.timeout);
      pending.reject(error);
    }
  }
}

function isBridgeResponse(value: unknown): value is BridgeResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.requestId === "string" &&
    typeof record.ok === "boolean" &&
    (record.ok
      ? Object.prototype.hasOwnProperty.call(record, "data")
      : typeof record.error === "string")
  );
}

function asRecord(value: unknown, label: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`VISA bridge returned invalid ${label}.`);
  }
  return value as Record<string, unknown>;
}

function asString(value: unknown, label: string): string {
  if (typeof value !== "string") {
    throw new Error(`VISA bridge returned invalid ${label}.`);
  }
  return value;
}

function asNumber(value: unknown, label: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`VISA bridge returned invalid ${label}.`);
  }
  return value;
}

function asNumberArray(value: unknown, label: string): number[] {
  if (
    !Array.isArray(value) ||
    !value.every(
      (item) => typeof item === "number" && Number.isFinite(item),
    )
  ) {
    throw new Error(`VISA bridge returned invalid ${label}.`);
  }
  return value;
}

function parseTriggerSettings(data: Record<string, unknown>): TriggerSettings {
  const source = asString(data.source, "trigger source");
  const slope = asString(data.slope, "trigger slope").toUpperCase();
  if ((source !== "1" && source !== "2") || (slope !== "POS" && slope !== "NEG")) {
    throw new Error("VISA bridge returned unsupported edge trigger settings.");
  }
  return {
    mode: asString(data.mode, "trigger mode"),
    source,
    slope: slope === "POS" ? "positive" : "negative",
    level: asString(data.level, "trigger level"),
  };
}

function toError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}
