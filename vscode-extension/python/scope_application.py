import math
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Optional, Protocol

from scope_service import (
    AppliedScopeSettings,
    ScreenCapture,
    ScopeMeasurements,
    ScopeService,
    ScopeSettings,
    ScopeStatus,
    TriggerSettings,
    VisaResources,
    WaveformData,
)


class ScopeServicePort(Protocol):
    def list_backends(self) -> list[str]:
        ...

    def list_resources(self, backend: str) -> VisaResources:
        ...

    def read_status(self, backend: str, resource: str) -> ScopeStatus:
        ...

    def set_acquisition_state(
        self, backend: str, resource: str, action: str
    ) -> None:
        ...

    def read_trigger_settings(self, backend: str, resource: str) -> TriggerSettings:
        ...

    def apply_trigger_settings(
        self, backend: str, resource: str, source: str, slope: str, level: float
    ) -> TriggerSettings:
        ...

    def read_measurements(
        self,
        backend: str,
        resource: str,
        channel: str,
    ) -> ScopeMeasurements:
        ...

    def read_settings(
        self,
        backend: str,
        resource: str,
        channel: str,
    ) -> ScopeSettings:
        ...

    def apply_settings(
        self,
        backend: str,
        resource: str,
        channel: str,
        channel_scale: float,
        timebase_scale: float,
    ) -> AppliedScopeSettings:
        ...

    def fetch_waveform(
        self,
        backend: str,
        resource: str,
        channels: Sequence[str],
    ) -> WaveformData:
        ...

    def capture_screen(self, backend: str, resource: str) -> ScreenCapture:
        ...


@dataclass(frozen=True)
class SettingsChange:
    channel: str
    channel_scale: float
    timebase_scale: float


class ScopeApplication:
    def __init__(self, scope_service: Optional[ScopeServicePort] = None):
        self.scope_service = (
            scope_service if scope_service is not None else ScopeService()
        )

    def list_backends(self) -> list[str]:
        return self.scope_service.list_backends()

    def list_resources(self, backend: str) -> VisaResources:
        return self.scope_service.list_resources(backend)

    def read_status(self, backend: str, resource: str) -> ScopeStatus:
        return self.scope_service.read_status(backend, resource)

    def set_acquisition_state(
        self, backend: str, resource: str, action: str
    ) -> None:
        if action not in ("run", "stop", "single"):
            raise ValueError("Acquisition action must be run, stop, or single.")
        self.scope_service.set_acquisition_state(backend, resource, action)

    def read_trigger_settings(
        self, backend: str, resource: str
    ) -> TriggerSettings:
        return self.scope_service.read_trigger_settings(backend, resource)

    def apply_trigger_settings(
        self,
        backend: str,
        resource: str,
        source: str,
        slope: str,
        level: float,
    ) -> TriggerSettings:
        self._validate_channel(source)
        if slope not in ("positive", "negative"):
            raise ValueError("Trigger slope must be positive or negative.")
        if not math.isfinite(level):
            raise ValueError("Trigger level must be a finite number.")
        return self.scope_service.apply_trigger_settings(
            backend, resource, source, slope, level
        )

    @staticmethod
    def format_measurement(value: str, unit: str) -> str:
        try:
            numeric_value = float(value)
        except ValueError:
            return f"{value} {unit}"
        if not math.isfinite(numeric_value) or abs(numeric_value) >= 1e36:
            return "N/A (no valid measurement)"
        return f"{value} {unit}"

    def read_measurements(
        self,
        backend: str,
        resource: str,
        channel: str,
    ) -> ScopeMeasurements:
        self._validate_channel(channel)
        return self.scope_service.read_measurements(backend, resource, channel)

    def read_settings(
        self,
        backend: str,
        resource: str,
        channel: str,
    ) -> ScopeSettings:
        self._validate_channel(channel)
        return self.scope_service.read_settings(backend, resource, channel)

    def prepare_settings_change(
        self,
        channel: str,
        channel_scale: str,
        timebase_scale: str,
    ) -> SettingsChange:
        self._validate_channel(channel)
        try:
            parsed_channel_scale = float(channel_scale)
        except (TypeError, ValueError) as error:
            raise ValueError("Channel scale must be a number.") from error
        try:
            parsed_timebase_scale = float(timebase_scale)
        except (TypeError, ValueError) as error:
            raise ValueError("Timebase scale must be a number.") from error

        if not math.isfinite(parsed_channel_scale) or parsed_channel_scale <= 0:
            raise ValueError("Channel scale must be a positive finite number.")
        if not math.isfinite(parsed_timebase_scale) or parsed_timebase_scale <= 0:
            raise ValueError("Timebase scale must be a positive finite number.")

        return SettingsChange(
            channel=channel,
            channel_scale=parsed_channel_scale,
            timebase_scale=parsed_timebase_scale,
        )

    def apply_settings(
        self,
        backend: str,
        resource: str,
        change: SettingsChange,
    ) -> AppliedScopeSettings:
        self._validate_channel(change.channel)
        if (
            not math.isfinite(change.channel_scale)
            or change.channel_scale <= 0
        ):
            raise ValueError("Channel scale must be a positive finite number.")
        if (
            not math.isfinite(change.timebase_scale)
            or change.timebase_scale <= 0
        ):
            raise ValueError("Timebase scale must be a positive finite number.")
        return self.scope_service.apply_settings(
            backend,
            resource,
            change.channel,
            change.channel_scale,
            change.timebase_scale,
        )

    def fetch_waveform(
        self,
        backend: str,
        resource: str,
        channels: Sequence[str],
    ) -> WaveformData:
        if not channels:
            raise ValueError("At least one waveform channel must be selected.")
        for channel in channels:
            self._validate_channel(channel)
        return self.scope_service.fetch_waveform(backend, resource, channels)

    def capture_screen(self, backend: str, resource: str) -> ScreenCapture:
        return self.scope_service.capture_screen(backend, resource)

    @staticmethod
    def _validate_channel(channel: str) -> None:
        if channel not in ("1", "2"):
            raise ValueError("Channel must be '1' or '2'.")
