import json
import sys
from dataclasses import asdict, is_dataclass
from typing import Optional, TextIO

from scope_application import ScopeApplication


def dispatch_request(
    application: ScopeApplication,
    request: object,
) -> dict[str, object]:
    request_id = ""
    if isinstance(request, dict) and isinstance(request.get("requestId"), str):
        request_id = request["requestId"]

    try:
        if not isinstance(request, dict):
            raise ValueError("Request must be a JSON object.")
        if not request_id:
            raise ValueError("Request must include a non-empty requestId.")
        command = request.get("command")
        if not isinstance(command, str):
            raise ValueError("Request must include a command.")
        payload = request.get("payload", {})
        if not isinstance(payload, dict):
            raise ValueError("Request payload must be a JSON object.")

        data = _execute(application, command, payload)
        return {"requestId": request_id, "ok": True, "data": _to_json_data(data)}
    except Exception as error:
        return {"requestId": request_id, "ok": False, "error": str(error)}


def _execute(
    application: ScopeApplication,
    command: str,
    payload: dict[str, object],
) -> object:
    if command == "list_backends":
        return application.list_backends()
    if command == "list_resources":
        return application.list_resources(_read_string(payload, "backend"))
    if command == "read_status":
        return application.read_status(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
        )
    if command == "set_acquisition_state":
        return application.set_acquisition_state(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
            _read_string(payload, "action"),
        )
    if command == "read_trigger_settings":
        return application.read_trigger_settings(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
        )
    if command == "apply_trigger_settings":
        return application.apply_trigger_settings(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
            _read_string(payload, "source"),
            _read_string(payload, "slope"),
            _read_number(payload, "level"),
        )
    if command == "read_measurements":
        return application.read_measurements(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
            _read_string(payload, "channel"),
        )
    if command == "read_settings":
        return application.read_settings(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
            _read_string(payload, "channel"),
        )
    if command == "apply_settings":
        channel = _read_string(payload, "channel")
        change = application.prepare_settings_change(
            channel,
            _read_number_text(payload, "channelScale"),
            _read_number_text(payload, "timebaseScale"),
        )
        return application.apply_settings(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
            change,
        )
    if command == "fetch_waveform":
        channels = payload.get("channels")
        if not isinstance(channels, list) or not all(
            isinstance(channel, str) for channel in channels
        ):
            raise ValueError("Field 'channels' must be a list of channel strings.")
        return application.fetch_waveform(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
            channels,
        )
    if command == "capture_screen":
        return application.capture_screen(
            _read_string(payload, "backend"),
            _read_string(payload, "resource"),
        )
    raise ValueError(f"Unsupported bridge command: {command}")


def _read_string(payload: dict[str, object], key: str) -> str:
    value = payload.get(key)
    if not isinstance(value, str) or not value:
        raise ValueError(f"Missing or invalid '{key}'.")
    return value


def _read_number_text(payload: dict[str, object], key: str) -> str:
    value = payload.get(key)
    if isinstance(value, bool) or not isinstance(value, (str, int, float)):
        raise ValueError(f"Missing or invalid '{key}'.")
    return str(value)


def _read_number(payload: dict[str, object], key: str) -> float:
    value = payload.get(key)
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValueError(f"Missing or invalid '{key}'.")
    return float(value)


def _to_json_data(value: object) -> object:
    if is_dataclass(value) and not isinstance(value, type):
        return asdict(value)
    if isinstance(value, tuple):
        return [_to_json_data(item) for item in value]
    if isinstance(value, list):
        return [_to_json_data(item) for item in value]
    if isinstance(value, dict):
        return {key: _to_json_data(item) for key, item in value.items()}
    return value


def main(
    application: Optional[ScopeApplication] = None,
    stdin: TextIO = sys.stdin,
    stdout: TextIO = sys.stdout,
) -> None:
    scope_application = application if application is not None else ScopeApplication()
    for line in stdin:
        if not line.strip():
            continue
        try:
            request = json.loads(line)
        except json.JSONDecodeError as error:
            print(f"Invalid JSON request: {error}", file=sys.stderr, flush=True)
            continue
        response = dispatch_request(scope_application, request)
        stdout.write(json.dumps(response, allow_nan=False) + "\n")
        stdout.flush()


if __name__ == "__main__":
    main()
