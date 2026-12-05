import type {
  AppliedSettings,
  Channel,
  ChannelWaveform,
  ScopeBackend,
  ScopeMeasurements,
  ScopeResource,
  ScopeSettings,
  ScopeStatus,
  WaveformData,
} from "./scopeBackend";

export class DemoScopeBackend implements ScopeBackend {
  readonly label = "Demo (simulated)";

  private readonly resource: ScopeResource = {
    address: "DEMO::DSOX1102G::INSTR",
    label: "DSOX1102G Demo Instrument",
  };

  private readonly channelScales: Record<Channel, number> = {
    "1": 5,
    "2": 5,
  };

  private timebaseScale = 0.0001;

  async listResources(): Promise<ScopeResource[]> {
    return [this.resource];
  }

  async readStatus(resource: string): Promise<ScopeStatus> {
    this.assertResource(resource);
    return {
      instrumentId: "KEYSIGHT TECHNOLOGIES,DSOX1102G,DEMO,1.0",
      channel1Scale: this.channelScales["1"].toExponential(2),
      channel2Scale: this.channelScales["2"].toExponential(2),
      timebaseScale: this.timebaseScale.toExponential(2),
      instrumentError: '0,"No error (simulated)"',
    };
  }

  async readMeasurements(
    resource: string,
    channel: Channel,
  ): Promise<ScopeMeasurements> {
    this.assertResource(resource);
    this.assertChannel(channel);
    return {
      vpp: channel === "1" ? "1.2" : "0.8",
      frequency: channel === "1" ? "1000" : "2000",
    };
  }

  async readSettings(resource: string, channel: Channel): Promise<ScopeSettings> {
    this.assertResource(resource);
    this.assertChannel(channel);
    return {
      channelScale: this.channelScales[channel].toExponential(2),
      timebaseScale: this.timebaseScale.toExponential(2),
    };
  }

  async applySettings(
    resource: string,
    channel: Channel,
    channelScale: number,
    timebaseScale: number,
  ): Promise<AppliedSettings> {
    this.assertResource(resource);
    this.assertChannel(channel);
    if (!Number.isFinite(channelScale) || channelScale <= 0) {
      throw new Error("Channel scale must be a positive finite number.");
    }
    if (!Number.isFinite(timebaseScale) || timebaseScale <= 0) {
      throw new Error("Timebase scale must be a positive finite number.");
    }

    this.channelScales[channel] = channelScale;
    this.timebaseScale = timebaseScale;
    return {
      settings: {
        channelScale: channelScale.toExponential(2),
        timebaseScale: timebaseScale.toExponential(2),
      },
      instrumentError: '0,"No error (simulated)"',
    };
  }

  async fetchWaveform(
    resource: string,
    channels: Channel[],
  ): Promise<WaveformData> {
    this.assertResource(resource);
    if (!channels.length) {
      throw new Error("At least one waveform channel must be selected.");
    }

    const timePosition = 0;
    const timeStart = timePosition - 5 * this.timebaseScale;
    const pointCount = 1001;
    const channelData: Partial<Record<Channel, ChannelWaveform>> = {};
    for (const channel of channels) {
      this.assertChannel(channel);
      const amplitude = channel === "1" ? 0.6 : 0.4;
      const frequency = channel === "1" ? 1000 : 2000;
      const times: number[] = [];
      const volts: number[] = [];
      for (let index = 0; index < pointCount; index += 1) {
        const time =
          timeStart +
          (10 * this.timebaseScale * index) / (pointCount - 1);
        times.push(time);
        volts.push(amplitude * Math.sin(2 * Math.PI * frequency * time));
      }
      channelData[channel] = {
        times,
        volts,
        scale: this.channelScales[channel],
        offset: 0,
      };
    }

    return {
      channels: channelData,
      timebaseScale: this.timebaseScale,
      timePosition,
    };
  }

  private assertResource(resource: string): void {
    if (resource !== this.resource.address) {
      throw new Error("The selected demo instrument is not available.");
    }
  }

  private assertChannel(channel: string): asserts channel is Channel {
    if (channel !== "1" && channel !== "2") {
      throw new Error("Channel must be '1' or '2'.");
    }
  }
}
