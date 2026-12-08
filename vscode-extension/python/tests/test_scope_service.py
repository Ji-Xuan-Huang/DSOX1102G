import unittest
from unittest.mock import patch

from scope_service import (
    AppliedScopeSettings,
    ChannelWaveform,
    ScopeMeasurements,
    ScopeService,
    ScopeSettings,
    ScopeStatus,
    VisaResources,
    WaveformData,
    read_scope_status,
)


class FakeInstrument:
    def __init__(self):
        self.commands = []
        self.writes = []
        self.timeout = 0
        self.closed = False
        self.waveform_source = "CHANnel2"
        self.waveform_format = "WORD"

    def query(self, command):
        self.commands.append(command)
        responses = {
            ":CHANnel1:SCALe?": " 0.5 ",
            ":CHANnel2:SCALe?": " 1.0 ",
            ":TIMebase:SCALe?": " 0.002 ",
            ":SYSTem:ERRor?": ' 0,"No error" ',
            ":MEASure:VPP? CHANnel1": " 2.5 ",
            ":MEASure:FREQuency? CHANnel1": " 1000 ",
            ":CHANnel1:OFFSet?": "0",
            ":TIMebase:POSition?": "0.001",
            ":WAVeform:SOURce?": self.waveform_source,
            ":WAVeform:FORMat?": self.waveform_format,
        }
        return responses[command]

    def write(self, command):
        self.writes.append(command)
        if command.startswith(":WAVeform:SOURce "):
            self.waveform_source = command.split(" ", 1)[1]
        elif command.startswith(":WAVeform:FORMat "):
            self.waveform_format = command.split(" ", 1)[1]
        return 0

    def query_ascii_values(self, command, **kwargs):
        return [0, 0, 0, 0, 0.25, 1, 0, 0.5, -1, 10]

    def query_binary_values(self, command, **kwargs):
        return [10, 12]

    def close(self):
        self.closed = True


class FakeResourceManager:
    def __init__(self, instrument=None):
        self.instrument = instrument or FakeInstrument()
        self.visalib = "Fake VISA library"
        self.closed = False

    def list_resources(self):
        return ("USB0::INSTR",)

    def open_resource(self, resource):
        return self.instrument

    def close(self):
        self.closed = True


class ReadScopeStatusTests(unittest.TestCase):
    def test_queries_status_and_returns_trimmed_values(self):
        instrument = FakeInstrument()

        status = read_scope_status(instrument)

        self.assertEqual(
            status,
            ScopeStatus(
                channel_1_scale="0.5",
                channel_2_scale="1.0",
                timebase_scale="0.002",
                instrument_error='0,"No error"',
            ),
        )
        self.assertEqual(
            instrument.commands,
            [
                ":CHANnel1:SCALe?",
                ":CHANnel2:SCALe?",
                ":TIMebase:SCALe?",
                ":SYSTem:ERRor?",
            ],
        )

    def test_service_lists_resources_and_closes_manager(self):
        manager = FakeResourceManager()
        service = ScopeService()

        with patch(
            "scope_service.pyvisa.ResourceManager",
            return_value=manager,
        ) as create_manager:
            resources = service.list_resources("ivi")

        create_manager.assert_called_once_with("@ivi")
        self.assertEqual(
            resources,
            VisaResources(
                library="Fake VISA library",
                resources=("USB0::INSTR",),
            ),
        )
        self.assertTrue(manager.closed)

    def test_service_reads_status_and_closes_instrument_and_manager(self):
        instrument = FakeInstrument()
        manager = FakeResourceManager(instrument)
        service = ScopeService()

        with patch("scope_service.pyvisa.ResourceManager", return_value=manager):
            status = service.read_status("ivi", "USB0::INSTR")

        self.assertEqual(status.channel_1_scale, "0.5")
        self.assertEqual(instrument.timeout, 10000)
        self.assertTrue(instrument.closed)
        self.assertTrue(manager.closed)

    def test_service_closes_connections_when_operation_fails(self):
        instrument = FakeInstrument()
        manager = FakeResourceManager(instrument)
        service = ScopeService()

        def fail(_instrument):
            raise RuntimeError("instrument failure")

        with patch("scope_service.pyvisa.ResourceManager", return_value=manager):
            with self.assertRaisesRegex(RuntimeError, "instrument failure"):
                service.run_with_instrument("ivi", "USB0::INSTR", fail)

        self.assertTrue(instrument.closed)
        self.assertTrue(manager.closed)

    def test_service_reads_measurements(self):
        instrument = FakeInstrument()
        manager = FakeResourceManager(instrument)

        with patch("scope_service.pyvisa.ResourceManager", return_value=manager):
            result = ScopeService().read_measurements(
                "ivi",
                "USB0::INSTR",
                "1",
            )

        self.assertEqual(result, ScopeMeasurements("2.5", "1000"))
        self.assertEqual(
            instrument.commands,
            [":MEASure:VPP? CHANnel1", ":MEASure:FREQuency? CHANnel1"],
        )

    def test_service_reads_and_applies_settings(self):
        instrument = FakeInstrument()
        manager = FakeResourceManager(instrument)

        with patch("scope_service.pyvisa.ResourceManager", return_value=manager):
            service = ScopeService()
            settings = service.read_settings("ivi", "USB0::INSTR", "1")
            applied = service.apply_settings(
                "ivi",
                "USB0::INSTR",
                "1",
                2.5,
                0.0001,
            )

        self.assertEqual(settings, ScopeSettings("0.5", "0.002"))
        self.assertEqual(
            applied,
            AppliedScopeSettings(
                settings=ScopeSettings("0.5", "0.002"),
                instrument_error='0,"No error"',
            ),
        )
        self.assertIn(":CHANnel1:SCALe 2.5", instrument.writes)
        self.assertIn(":TIMebase:SCALe 0.0001", instrument.writes)

    def test_service_fetches_waveform_and_restores_instrument_state(self):
        instrument = FakeInstrument()
        manager = FakeResourceManager(instrument)

        with patch("scope_service.pyvisa.ResourceManager", return_value=manager):
            result = ScopeService().fetch_waveform(
                "ivi",
                "USB0::INSTR",
                ("1",),
            )

        self.assertEqual(
            result,
            WaveformData(
                channels={
                    "1": ChannelWaveform(
                        times=[1.0, 1.25],
                        volts=[-1.0, 0.0],
                        scale=0.5,
                        offset=0.0,
                    )
                },
                timebase_scale=0.002,
                time_position=0.001,
            ),
        )
        self.assertEqual(instrument.waveform_source, "CHANnel2")
        self.assertEqual(instrument.waveform_format, "WORD")
        self.assertIn(":WAVeform:SOURce CHANnel1", instrument.writes)


if __name__ == "__main__":
    unittest.main()
