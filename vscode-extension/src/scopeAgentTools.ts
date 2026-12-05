import * as vscode from "vscode";
import type {
  AppliedSettings,
  Channel,
  ScopeBackend,
  ScopeMeasurements,
  ScopeSettings,
  ScopeStatus,
} from "./scopeBackend";

export const activeInstrumentStateKey = "dsox1102g.activeInstrument";

interface ActiveInstrument {
  mode: "demo" | "visa";
  backend: string;
  resource: string;
}

interface ChannelInput {
  channel: Channel;
}

interface ApplySettingsInput {
  resource: string;
  channel: Channel;
  channelScale?: number;
  timebaseScale?: number;
}

type EmptyInput = Record<string, never>;
type BackendFactory = () => ScopeBackend;
type ReadOperation<T> = (
  backend: ScopeBackend,
  activeInstrument: ActiveInstrument,
  input: T,
) => Promise<ScopeStatus | ScopeMeasurements | ScopeSettings>;
type InstrumentTarget = {
  active: ActiveInstrument;
  backend: ScopeBackend;
};

export function registerScopeAgentTools(
  context: vscode.ExtensionContext,
  getBackend: BackendFactory,
): vscode.Disposable[] {
  const statusTool = createReadTool<EmptyInput>(
    context,
    getBackend,
    "Reading oscilloscope status",
    async (backend, active) =>
      backend.readStatus(active.backend, active.resource),
  );
  const measurementsTool = createReadTool<ChannelInput>(
    context,
    getBackend,
    "Measuring oscilloscope signal",
    async (backend, active, input) =>
      backend.readMeasurements(
        active.backend,
        active.resource,
        readChannel(input),
      ),
  );
  const settingsTool = createReadTool<ChannelInput>(
    context,
    getBackend,
    "Reading oscilloscope settings",
    async (backend, active, input) =>
      backend.readSettings(
        active.backend,
        active.resource,
        readChannel(input),
      ),
  );
  const applySettingsTool = createApplySettingsTool(context, getBackend);

  return [
    vscode.lm.registerTool("dsox1102g_read_scope_status", statusTool),
    vscode.lm.registerTool("dsox1102g_measure_scope_signal", measurementsTool),
    vscode.lm.registerTool("dsox1102g_read_scope_settings", settingsTool),
    vscode.lm.registerTool(
      "dsox1102g_apply_scope_settings",
      applySettingsTool,
    ),
  ];
}

function createReadTool<T>(
  context: vscode.ExtensionContext,
  getBackend: BackendFactory,
  invocationMessage: string,
  read: ReadOperation<T>,
): vscode.LanguageModelTool<T> {
  return {
    prepareInvocation: () => ({ invocationMessage }),
    invoke: async ({ input }, token) => {
      if (token.isCancellationRequested) {
        throw new Error("The oscilloscope request was cancelled.");
      }

      const { active, backend } = await getActiveVisaTarget(
        context,
        getBackend,
      );
      const result = await read(backend, active, input);
      return new vscode.LanguageModelToolResult([
        new vscode.LanguageModelTextPart(JSON.stringify(result, null, 2)),
      ]);
    },
  };
}

function createApplySettingsTool(
  context: vscode.ExtensionContext,
  getBackend: BackendFactory,
): vscode.LanguageModelTool<ApplySettingsInput> {
  return {
    prepareInvocation: ({ input }) => {
      const selected = readActiveInstrument(context);
      const confirmation = new vscode.MarkdownString();
      confirmation.appendText(
        "Apply these settings to the selected physical oscilloscope?\n\n" +
          `VISA resource: ${input.resource}\n` +
          `Channel: CH${input.channel}\n` +
          `Vertical scale: ${input.channelScale === undefined ? "keep current" : `${input.channelScale} V/div`}\n` +
          `Timebase: ${input.timebaseScale === undefined ? "keep current" : `${input.timebaseScale} s/div`}`,
      );
      if (!selected || selected.mode !== "visa") {
        confirmation.appendText(
          "\n\nNo physical VISA instrument is currently selected in the dashboard. This request will be rejected.",
        );
      } else if (selected.resource !== input.resource) {
        confirmation.appendText(
          `\n\nThe dashboard currently selects a different resource: ${selected.resource}. This request will be rejected.`,
        );
      }
      return {
        invocationMessage: `Applying settings to CH${input.channel}`,
        confirmationMessages: {
          title: "Apply oscilloscope settings?",
          message: confirmation,
        },
      };
    },
    invoke: async ({ input }, token) => {
      if (token.isCancellationRequested) {
        throw new Error("The oscilloscope settings change was cancelled.");
      }
      validateApplySettingsInput(input);

      const { active, backend } = await getActiveVisaTarget(
        context,
        getBackend,
      );
      if (input.resource !== active.resource) {
        throw new Error(
          `The dashboard selection changed to '${active.resource}' after confirmation. Review the selected resource and confirm the settings change again.`,
        );
      }

      const currentSettings = await backend.readSettings(
        active.backend,
        active.resource,
        input.channel,
      );
      const currentChannelScale = parsePositiveSetting(
        currentSettings.channelScale,
        "current channel scale",
      );
      const currentTimebaseScale = parsePositiveSetting(
        currentSettings.timebaseScale,
        "current timebase scale",
      );
      const channelScale = input.channelScale ?? currentChannelScale;
      const timebaseScale = input.timebaseScale ?? currentTimebaseScale;
      const result: AppliedSettings = await backend.applySettings(
        active.backend,
        active.resource,
        input.channel,
        channelScale,
        timebaseScale,
      );
      return new vscode.LanguageModelToolResult([
        new vscode.LanguageModelTextPart(
          JSON.stringify(
            {
              previousSettings: currentSettings,
              appliedSettings: result.settings,
              instrumentError: result.instrumentError,
            },
            null,
            2,
          ),
        ),
      ]);
    },
  };
}

async function getActiveVisaTarget(
  context: vscode.ExtensionContext,
  getBackend: BackendFactory,
): Promise<InstrumentTarget> {
  const active = readActiveInstrument(context);
  if (!active) {
    throw new Error(
      "No oscilloscope is selected. Open the DSOX1102G dashboard, select a VISA instrument resource, and try again.",
    );
  }
  if (active.mode !== "visa") {
    throw new Error(
      "The dashboard is using Demo mode. Switch dsox1102g.connectionMode to VISA and select a physical instrument resource.",
    );
  }

  const backend = getBackend();
  if (backend.mode !== "visa") {
    throw new Error(
      "The Extension is using Demo mode. Switch dsox1102g.connectionMode to VISA, then select a physical instrument in the dashboard.",
    );
  }

  const backends = await backend.listBackends();
  if (!backends.includes(active.backend)) {
    throw new Error(
      `The selected VISA backend '${active.backend}' is no longer available. Refresh resources in the dashboard.`,
    );
  }

  const resources = await backend.listResources(active.backend);
  if (!resources.some((resource) => resource.address === active.resource)) {
    throw new Error(
      `The selected VISA resource '${active.resource}' is no longer available. Refresh resources and select an instrument in the dashboard.`,
    );
  }

  return { active, backend };
}

function validateApplySettingsInput(input: ApplySettingsInput): void {
  if (typeof input.resource !== "string" || input.resource.length === 0) {
    throw new Error("A VISA resource address is required.");
  }
  if (input.channel !== "1" && input.channel !== "2") {
    throw new Error("Channel must be either 1 or 2.");
  }
  if (
    input.channelScale === undefined &&
    input.timebaseScale === undefined
  ) {
    throw new Error(
      "Provide at least one setting to change: channelScale or timebaseScale.",
    );
  }
  if (
    input.channelScale !== undefined &&
    (!Number.isFinite(input.channelScale) || input.channelScale <= 0)
  ) {
    throw new Error("Channel scale must be a positive finite number.");
  }
  if (
    input.timebaseScale !== undefined &&
    (!Number.isFinite(input.timebaseScale) || input.timebaseScale <= 0)
  ) {
    throw new Error("Timebase scale must be a positive finite number.");
  }
}

function parsePositiveSetting(value: string, label: string): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`The instrument returned an invalid ${label}.`);
  }
  return parsed;
}

function readActiveInstrument(
  context: vscode.ExtensionContext,
): ActiveInstrument | undefined {
  const value = context.workspaceState.get<unknown>(activeInstrumentStateKey);
  if (
    typeof value !== "object" ||
    value === null ||
    !("mode" in value) ||
    (value.mode !== "demo" && value.mode !== "visa") ||
    !("backend" in value) ||
    typeof value.backend !== "string" ||
    !("resource" in value) ||
    typeof value.resource !== "string" ||
    value.resource.length === 0
  ) {
    return undefined;
  }
  return {
    mode: value.mode,
    backend: value.backend,
    resource: value.resource,
  };
}

function readChannel(input: ChannelInput): Channel {
  if (input.channel !== "1" && input.channel !== "2") {
    throw new Error("Channel must be either 1 or 2.");
  }
  return input.channel;
}
