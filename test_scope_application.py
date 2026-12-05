import unittest

from scope_application import ScopeApplication, SettingsChange


class FakeScopeService:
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
        return "status"

    def read_measurements(self, backend, resource, channel):
        self.calls.append(("read_measurements", backend, resource, channel))
        return "measurements"

    def read_settings(self, backend, resource, channel):
        self.calls.append(("read_settings", backend, resource, channel))
        return "settings"

    def apply_settings(
        self,
        backend,
        resource,
        channel,
        channel_scale,
        timebase_scale,
    ):
        self.calls.append(
            (
                "apply_settings",
                backend,
                resource,
                channel,
                channel_scale,
                timebase_scale,
            )
        )
        return "applied"

    def fetch_waveform(self, backend, resource, channels):
        self.calls.append(("fetch_waveform", backend, resource, tuple(channels)))
        return "waveform"


class ScopeApplicationTests(unittest.TestCase):
    def setUp(self):
        self.service = FakeScopeService()
        self.application = ScopeApplication(self.service)

    def test_prepare_settings_change_parses_and_validates_values(self):
        change = self.application.prepare_settings_change("1", "0.5", "1e-4")

        self.assertEqual(change, SettingsChange("1", 0.5, 0.0001))

    def test_measurement_format_is_shared_and_handles_invalid_values(self):
        self.assertEqual(
            self.application.format_measurement("1.2", "V"),
            "1.2 V",
        )
        self.assertEqual(
            self.application.format_measurement("1e37", "Hz"),
            "N/A (no valid measurement)",
        )
        self.assertEqual(
            self.application.format_measurement("unavailable", "Hz"),
            "unavailable Hz",
        )

    def test_prepare_settings_change_rejects_invalid_values(self):
        cases = (
            ("3", "1", "1", "Channel must be '1' or '2'."),
            ("1", "not a number", "1", "Channel scale must be a number."),
            ("1", "0", "1", "Channel scale must be a positive finite number."),
            ("1", "1", "inf", "Timebase scale must be a positive finite number."),
        )
        for channel, scale, timebase, expected_error in cases:
            with self.subTest(channel=channel, scale=scale, timebase=timebase):
                with self.assertRaisesRegex(ValueError, expected_error):
                    self.application.prepare_settings_change(
                        channel,
                        scale,
                        timebase,
                    )

        self.assertEqual(self.service.calls, [])

    def test_operations_validate_inputs_then_delegate_to_service(self):
        measurements = self.application.read_measurements(
            "ivi",
            "USB0::INSTR",
            "2",
        )
        change = self.application.prepare_settings_change("1", "0.5", "0.001")
        applied = self.application.apply_settings(
            "ivi",
            "USB0::INSTR",
            change,
        )
        waveform = self.application.fetch_waveform(
            "ivi",
            "USB0::INSTR",
            ("1", "2"),
        )

        self.assertEqual(measurements, "measurements")
        self.assertEqual(applied, "applied")
        self.assertEqual(waveform, "waveform")
        self.assertEqual(
            self.service.calls,
            [
                ("read_measurements", "ivi", "USB0::INSTR", "2"),
                ("apply_settings", "ivi", "USB0::INSTR", "1", 0.5, 0.001),
                ("fetch_waveform", "ivi", "USB0::INSTR", ("1", "2")),
            ],
        )

    def test_invalid_operation_input_does_not_reach_service(self):
        with self.assertRaisesRegex(ValueError, "Channel must be"):
            self.application.read_settings("ivi", "USB0::INSTR", "invalid")
        with self.assertRaisesRegex(ValueError, "At least one waveform channel"):
            self.application.fetch_waveform("ivi", "USB0::INSTR", ())
        with self.assertRaisesRegex(ValueError, "Channel must be"):
            self.application.fetch_waveform("ivi", "USB0::INSTR", ("1", "3"))

        self.assertEqual(self.service.calls, [])


if __name__ == "__main__":
    unittest.main()
