export type Channel = "1" | "2";
export type BridgeRuntime = "demo" | "bundled-exe" | "development-python";

export interface ScopeResource {
  address: string;
  label: string;
  library?: string;
}

export interface ScopeStatus {
  instrumentId: string;
  channel1Scale: string;
  channel2Scale: string;
  timebaseScale: string;
  instrumentError: string;
}

export interface ScopeMeasurements {
  vpp: string;
  frequency: string;
}

export interface ScopeSettings {
  channelScale: string;
  timebaseScale: string;
}

export interface AppliedSettings {
  settings: ScopeSettings;
  instrumentError: string;
}

export interface TriggerSettings {
  mode: string;
  source: Channel;
  slope: "positive" | "negative";
  level: string;
}

export interface ChannelWaveform {
  times: number[];
  volts: number[];
  scale: number;
  offset: number;
}

export interface WaveformData {
  channels: Partial<Record<Channel, ChannelWaveform>>;
  timebaseScale: number;
  timePosition: number;
}

export type AcquisitionAction = "run" | "stop" | "single";

export interface ScopeBackend {
  readonly label: string;
  readonly mode: "demo" | "visa";
  readonly bridgeRuntime: BridgeRuntime;

  listBackends(): Promise<string[]>;
  listResources(backend: string): Promise<ScopeResource[]>;
  readStatus(backend: string, resource: string): Promise<ScopeStatus>;
  setAcquisitionState(
    backend: string,
    resource: string,
    action: AcquisitionAction,
  ): Promise<void>;
  readTriggerSettings(backend: string, resource: string): Promise<TriggerSettings>;
  applyTriggerSettings(
    backend: string,
    resource: string,
    source: Channel,
    slope: "positive" | "negative",
    level: number,
  ): Promise<TriggerSettings>;
  readMeasurements(
    backend: string,
    resource: string,
    channel: Channel,
  ): Promise<ScopeMeasurements>;
  readSettings(
    backend: string,
    resource: string,
    channel: Channel,
  ): Promise<ScopeSettings>;
  applySettings(
    backend: string,
    resource: string,
    channel: Channel,
    channelScale: number,
    timebaseScale: number,
  ): Promise<AppliedSettings>;
  fetchWaveform(
    backend: string,
    resource: string,
    channels: Channel[],
  ): Promise<WaveformData>;
  captureScreen(backend: string, resource: string): Promise<string>;
  dispose(): void;
}
