from collections.abc import Callable, Sequence
from base64 import b64encode
from dataclasses import dataclass
from typing import Protocol, TypeVar, cast

import pyvisa
from pyvisa.highlevel import list_backends


class VisaInstrument(Protocol):
    timeout: int

    def query(self, command: str) -> str:
        ...

    def write(self, command: str) -> int:
        ...

    def query_ascii_values(
        self, command: str, **kwargs: object
    ) -> Sequence[float]:
        ...

    def query_binary_values(
        self, command: str, **kwargs: object
    ) -> list[int]:
        ...

    def close(self) -> None:
        ...


@dataclass(frozen=True)
class ScopeStatus:
    channel_1_scale: str
    channel_2_scale: str
    timebase_scale: str
    instrument_error: str


@dataclass(frozen=True)
class ScopeMeasurements:
    vpp: str
    frequency: str


@dataclass(frozen=True)
class ScopeSettings:
    channel_scale: str
    timebase_scale: str


@dataclass(frozen=True)
class TriggerSettings:
    mode: str
    source: str
    slope: str
    level: str


@dataclass(frozen=True)
class AppliedScopeSettings:
    settings: ScopeSettings
    instrument_error: str


@dataclass(frozen=True)
class ChannelWaveform:
    times: list[float]
    volts: list[float]
    scale: float
    offset: float


@dataclass(frozen=True)
class WaveformData:
    channels: dict[str, ChannelWaveform]
    timebase_scale: float
    time_position: float


@dataclass(frozen=True)
class ScreenCapture:
    image_base64: str


@dataclass(frozen=True)
class VisaResources:
    library: str
    resources: tuple[str, ...]


_Result = TypeVar("_Result")


def read_scope_status(instrument: VisaInstrument) -> ScopeStatus:
    return ScopeStatus(
        channel_1_scale=instrument.query(":CHANnel1:SCALe?").strip(),
        channel_2_scale=instrument.query(":CHANnel2:SCALe?").strip(),
        timebase_scale=instrument.query(":TIMebase:SCALe?").strip(),
        instrument_error=instrument.query(":SYSTem:ERRor?").strip(),
    )


class ScopeService:
    def read_trigger_settings(
        self, backend: str, resource: str
    ) -> TriggerSettings:
        def operation(instrument: VisaInstrument) -> TriggerSettings:
            mode = instrument.query(":TRIGger:MODE?").strip().upper()
            source = instrument.query(":TRIGger:EDGE:SOURce?").strip().upper()
            if source not in ("CHAN1", "CHAN2"):
                raise ValueError(
                    f"Unsupported edge trigger source '{source}'; select CH1 or CH2."
                )
            slope = instrument.query(":TRIGger:EDGE:SLOPe?").strip().upper()
            if slope not in ("POS", "NEG"):
                raise ValueError(
                    f"Unsupported edge trigger slope '{slope}'; select rising or falling."
                )
            channel = source[-1]
            level = instrument.query(
                f":TRIGger:EDGE:LEVel? CHANnel{channel}"
            ).strip()
            return TriggerSettings(mode, channel, slope, level)

        return self.run_with_instrument(backend, resource, operation)

    def apply_trigger_settings(
        self,
        backend: str,
        resource: str,
        source: str,
        slope: str,
        level: float,
    ) -> TriggerSettings:
        def operation(instrument: VisaInstrument) -> TriggerSettings:
            instrument.write(":TRIGger:MODE EDGE")
            instrument.write(f":TRIGger:EDGE:SOURce CHANnel{source}")
            instrument.write(
                f":TRIGger:EDGE:SLOPe {'POSitive' if slope == 'positive' else 'NEGative'}"
            )
            instrument.write(f":TRIGger:EDGE:LEVel {level:.12g}")
            mode = instrument.query(":TRIGger:MODE?").strip().upper()
            actual_source = instrument.query(":TRIGger:EDGE:SOURce?").strip().upper()
            actual_slope = instrument.query(":TRIGger:EDGE:SLOPe?").strip().upper()
            actual_level = instrument.query(
                f":TRIGger:EDGE:LEVel? CHANnel{source}"
            ).strip()
            if actual_source not in ("CHAN1", "CHAN2") or actual_slope not in ("POS", "NEG"):
                raise ValueError("The instrument returned unsupported trigger settings.")
            return TriggerSettings(mode, actual_source[-1], actual_slope, actual_level)

        return self.run_with_instrument(backend, resource, operation)

    def set_acquisition_state(
        self, backend: str, resource: str, action: str
    ) -> None:
        commands = {
            "run": ":RUN",
            "stop": ":STOP",
            "single": ":SINGle",
        }
        try:
            command = commands[action]
        except KeyError as error:
            raise ValueError("Acquisition action must be run, stop, or single.") from error
        self.run_with_instrument(
            backend,
            resource,
            lambda instrument: instrument.write(command),
        )

    def list_backends(self) -> list[str]:
        return list_backends()

    def list_resources(self, backend: str) -> VisaResources:
        manager = pyvisa.ResourceManager(f"@{backend}")
        try:
            return VisaResources(
                library=str(manager.visalib),
                resources=tuple(manager.list_resources()),
            )
        finally:
            manager.close()

    def read_status(self, backend: str, resource: str) -> ScopeStatus:
        return self.run_with_instrument(
            backend,
            resource,
            read_scope_status,
        )

    def read_measurements(
        self,
        backend: str,
        resource: str,
        channel: str,
    ) -> ScopeMeasurements:
        def operation(instrument: VisaInstrument) -> ScopeMeasurements:
            source = f"CHANnel{channel}"
            return ScopeMeasurements(
                vpp=instrument.query(f":MEASure:VPP? {source}").strip(),
                frequency=instrument.query(
                    f":MEASure:FREQuency? {source}"
                ).strip(),
            )

        return self.run_with_instrument(backend, resource, operation)

    def read_settings(
        self,
        backend: str,
        resource: str,
        channel: str,
    ) -> ScopeSettings:
        def operation(instrument: VisaInstrument) -> ScopeSettings:
            return ScopeSettings(
                channel_scale=instrument.query(
                    f":CHANnel{channel}:SCALe?"
                ).strip(),
                timebase_scale=instrument.query(
                    ":TIMebase:SCALe?"
                ).strip(),
            )

        return self.run_with_instrument(backend, resource, operation)

    def apply_settings(
        self,
        backend: str,
        resource: str,
        channel: str,
        channel_scale: float,
        timebase_scale: float,
    ) -> AppliedScopeSettings:
        def operation(instrument: VisaInstrument) -> AppliedScopeSettings:
            instrument.write(
                f":CHANnel{channel}:SCALe {channel_scale:.12g}"
            )
            instrument.write(f":TIMebase:SCALe {timebase_scale:.12g}")
            settings = ScopeSettings(
                channel_scale=instrument.query(
                    f":CHANnel{channel}:SCALe?"
                ).strip(),
                timebase_scale=instrument.query(
                    ":TIMebase:SCALe?"
                ).strip(),
            )
            error = instrument.query(":SYSTem:ERRor?").strip()
            return AppliedScopeSettings(settings, error)

        return self.run_with_instrument(backend, resource, operation)

    def fetch_waveform(
        self,
        backend: str,
        resource: str,
        channels: Sequence[str],
    ) -> WaveformData:
        def operation(instrument: VisaInstrument) -> WaveformData:
            previous_source = instrument.query(":WAVeform:SOURce?").strip()
            previous_format = instrument.query(":WAVeform:FORMat?").strip()
            try:
                instrument.write(":WAVeform:FORMat BYTE")
                timebase_scale = float(
                    instrument.query(":TIMebase:SCALe?")
                )
                time_position = float(
                    instrument.query(":TIMebase:POSition?")
                )
                channel_data = {}
                for channel in channels:
                    instrument.write(f":WAVeform:SOURce CHANnel{channel}")
                    preamble = instrument.query_ascii_values(
                        ":WAVeform:PREamble?"
                    )
                    if len(preamble) < 10:
                        raise ValueError(
                            f"Unexpected channel {channel} waveform preamble: "
                            f"expected 10 fields, got {len(preamble)}."
                        )

                    points = instrument.query_binary_values(
                        ":WAVeform:DATA?",
                        datatype="B",
                        container=list,
                        header_fmt="ieee",
                    )
                    if not points:
                        raise ValueError(
                            "The instrument returned no waveform points "
                            f"for channel {channel}."
                        )

                    channel_scale = float(
                        instrument.query(f":CHANnel{channel}:SCALe?")
                    )
                    channel_offset = float(
                        instrument.query(f":CHANnel{channel}:OFFSet?")
                    )
                    x_increment, x_origin, x_reference = preamble[4:7]
                    y_increment, y_origin, y_reference = preamble[7:10]
                    times = [
                        (index - x_reference) * x_increment + x_origin
                        for index in range(len(points))
                    ]
                    volts = [
                        (value - y_reference) * y_increment + y_origin
                        for value in points
                    ]
                    channel_data[channel] = ChannelWaveform(
                        times=times,
                        volts=volts,
                        scale=channel_scale,
                        offset=channel_offset,
                    )

                return WaveformData(
                    channels=channel_data,
                    timebase_scale=timebase_scale,
                    time_position=time_position,
                )
            finally:
                instrument.write(f":WAVeform:SOURce {previous_source}")
                instrument.write(f":WAVeform:FORMat {previous_format}")

        return self.run_with_instrument(backend, resource, operation)

    def capture_screen(self, backend: str, resource: str) -> ScreenCapture:
        def operation(instrument: VisaInstrument) -> ScreenCapture:
            previous_ink_saver = (
                instrument.query(":HARDcopy:INKSaver?").strip().upper()
            )
            if previous_ink_saver not in ("0", "1", "OFF", "ON"):
                raise ValueError(
                    "The oscilloscope returned an invalid Ink Saver setting: "
                    f"{previous_ink_saver}."
                )
            restore_ink_saver = (
                "ON" if previous_ink_saver in ("1", "ON") else "OFF"
            )
            try:
                instrument.write(":HARDcopy:INKSaver OFF")
                image_bytes = instrument.query_binary_values(
                    ":DISPlay:DATA? PNG, COLor",
                    datatype="B",
                    container=list,
                    header_fmt="ieee",
                )
                if not image_bytes:
                    raise ValueError(
                        "The oscilloscope returned an empty screen image."
                    )
                return ScreenCapture(
                    b64encode(bytes(image_bytes)).decode("ascii")
                )
            finally:
                instrument.write(
                    f":HARDcopy:INKSaver {restore_ink_saver}"
                )

        return self.run_with_instrument(backend, resource, operation)

    def run_with_instrument(
        self,
        backend: str,
        resource: str,
        operation: Callable[[VisaInstrument], _Result],
    ) -> _Result:
        manager = None
        instrument = None
        result = None
        operation_error = None
        try:
            manager = pyvisa.ResourceManager(f"@{backend}")
            instrument = manager.open_resource(resource)
            instrument.timeout = 10000
            result = operation(instrument)
        except Exception as error:
            operation_error = error
        finally:
            for handle in (instrument, manager):
                if handle is not None:
                    try:
                        handle.close()
                    except Exception as error:
                        if operation_error is None:
                            operation_error = RuntimeError(
                                f"Failed to close VISA connection: {error}"
                            )

        if operation_error is not None:
            raise operation_error
        return cast(_Result, result)
