import json
import unittest
from dataclasses import dataclass
from io import StringIO

from scope_bridge import dispatch_request, main


@dataclass(frozen=True)
class FakeResult:
    channel_scale: str


class FakeApplication:
    def __init__(self):
        self.calls = []

    def list_backends(self):
        self.calls.append(("list_backends",))
        return ["ivi"]

    def list_resources(self, backend):
        self.calls.append(("list_resources", backend))
        return ("USB0::INSTR",)

    def read_status(self, backend, resource):
        self.calls.append(("read_status", backend, resource))
        return FakeResult("5")

    def read_measurements(self, backend, resource, channel):
        self.calls.append(("read_measurements", backend, resource, channel))
        return {"vpp": "1.2", "frequency": "1000"}

    def read_settings(self, backend, resource, channel):
        self.calls.append(("read_settings", backend, resource, channel))
        return FakeResult("5")

    def prepare_settings_change(self, channel, channel_scale, timebase_scale):
        self.calls.append(
            ("prepare_settings_change", channel, channel_scale, timebase_scale)
        )
        return (channel, float(channel_scale), float(timebase_scale))

    def apply_settings(self, backend, resource, change):
        self.calls.append(("apply_settings", backend, resource, change))
        return FakeResult("5")

    def fetch_waveform(self, backend, resource, channels):
        if not channels or any(channel not in ("1", "2") for channel in channels):
            raise ValueError("Channel must be '1' or '2'.")
        self.calls.append(
            ("fetch_waveform", backend, resource, tuple(channels))
        )
        return {"timebase_scale": 0.0001, "channels": {}}


class ScopeBridgeTests(unittest.TestCase):
    def setUp(self):
        self.application = FakeApplication()

    def test_dispatch_serializes_dataclasses_and_sequences(self):
        status = dispatch_request(
            self.application,
            {
                "requestId": "status-1",
                "command": "read_status",
                "payload": {"backend": "ivi", "resource": "USB0::INSTR"},
            },
        )
        resources = dispatch_request(
            self.application,
            {
                "requestId": "resources-1",
                "command": "list_resources",
                "payload": {"backend": "ivi"},
            },
        )

        self.assertEqual(
            status,
            {
                "requestId": "status-1",
                "ok": True,
                "data": {"channel_scale": "5"},
            },
        )
        self.assertEqual(resources["data"], ["USB0::INSTR"])

    def test_apply_settings_uses_application_validation_before_service(self):
        response = dispatch_request(
            self.application,
            {
                "requestId": "apply-1",
                "command": "apply_settings",
                "payload": {
                    "backend": "ivi",
                    "resource": "USB0::INSTR",
                    "channel": "1",
                    "channelScale": "2.5",
                    "timebaseScale": 0.0001,
                },
            },
        )

        self.assertTrue(response["ok"])
        self.assertEqual(
            self.application.calls,
            [
                ("prepare_settings_change", "1", "2.5", "0.0001"),
                (
                    "apply_settings",
                    "ivi",
                    "USB0::INSTR",
                    ("1", 2.5, 0.0001),
                ),
            ],
        )

    def test_invalid_request_returns_correlated_error(self):
        response = dispatch_request(
            self.application,
            {
                "requestId": "invalid-1",
                "command": "fetch_waveform",
                "payload": {
                    "backend": "ivi",
                    "resource": "USB0::INSTR",
                    "channels": ["1", "invalid"],
                },
            },
        )

        self.assertEqual(response["requestId"], "invalid-1")
        self.assertFalse(response["ok"])
        self.assertIn("Channel must be", response["error"])
        self.assertEqual(self.application.calls, [])

    def test_main_processes_multiple_json_lines(self):
        input_stream = StringIO(
            '{"requestId":"one","command":"list_backends"}\n'
            '{"requestId":"two","command":"read_status",'
            '"payload":{"backend":"ivi","resource":"USB0::INSTR"}}\n'
        )
        output_stream = StringIO()

        main(self.application, input_stream, output_stream)

        responses = [json.loads(line) for line in output_stream.getvalue().splitlines()]
        self.assertEqual([response["requestId"] for response in responses], ["one", "two"])
        self.assertTrue(all(response["ok"] for response in responses))


if __name__ == "__main__":
    unittest.main()
