export type Channel = "1" | "2";

export interface ScopeResource {
  address: string;
  label: string;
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

export interface ScopeBackend {
  readonly label: string;

  listResources(): Promise<ScopeResource[]>;
  readStatus(resource: string): Promise<ScopeStatus>;
  readMeasurements(resource: string, channel: Channel): Promise<ScopeMeasurements>;
  readSettings(resource: string, channel: Channel): Promise<ScopeSettings>;
  applySettings(
    resource: string,
    channel: Channel,
    channelScale: number,
    timebaseScale: number,
  ): Promise<AppliedSettings>;
  fetchWaveform(resource: string, channels: Channel[]): Promise<WaveformData>;
}
