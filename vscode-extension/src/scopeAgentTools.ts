import * as vscode from "vscode";
import type {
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

type EmptyInput = Record<string, never>;
type BackendFactory = () => ScopeBackend;
type ReadOperation<T> = (
  backend: ScopeBackend,
  activeInstrument: ActiveInstrument,
  input: T,
) => Promise<ScopeStatus | ScopeMeasurements | ScopeSettings>;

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

  return [
    vscode.lm.registerTool("dsox1102g_read_scope_status", statusTool),
    vscode.lm.registerTool("dsox1102g_measure_scope_signal", measurementsTool),
    vscode.lm.registerTool("dsox1102g_read_scope_settings", settingsTool),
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

      const result = await read(backend, active, input);
      return new vscode.LanguageModelToolResult([
        new vscode.LanguageModelTextPart(JSON.stringify(result, null, 2)),
      ]);
    },
  };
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
