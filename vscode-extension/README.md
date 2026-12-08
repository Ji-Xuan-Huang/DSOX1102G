# DSOX1102G Scope Tools Extension

This VS Code Extension opens a Webview dashboard for oscilloscope status,
measurements, settings, and waveform display.

The Extension supports two modes:

- **VISA** (default): starts the bundled Windows x64 bridge executable, which
  calls the internal `ScopeApplication` and `ScopeService`.
- **Demo**: uses simulated data only and does not communicate with a physical
  instrument.

## Development

1. Install Node.js/npm, Python, and a VISA runtime/backend that can access the
   oscilloscope. Python is used for local bridge development and packaging;
   the installed Extension bundles its runtime.
2. From the repository root, install the Python build dependencies:

   ```powershell
   .\.venv\Scripts\python.exe -m pip install -r vscode-extension\python\requirements-build.txt
   ```

3. In `vscode-extension`, run `npm install`.
4. Open the repository root in VS Code and press F5. The workspace launch
   configuration compiles the Extension and starts the Extension Development
   Host. The development host always uses the configured Python interpreter
   and source bridge in `python`, even if a packaged executable is present.
   Alternatively, open `vscode-extension` directly and run `npm run compile`
   before using its launch configuration.

Run the Python bridge tests from the repository root:

```powershell
python -m unittest discover -s vscode-extension\python -v
```

## Build and install a Windows x64 VSIX

From `vscode-extension`, run:

```powershell
npm install
npm run package:vsix
```

The package script builds `python\scope_bridge.py` with PyInstaller, stages the
complete onedir bundle under `bin/win32-x64`, compiles the Extension, and
creates a Windows x64 `.vsix` package. The build Python defaults to the repository
`.venv`; set `DSOX_PYTHON` to use another 64-bit Python interpreter.

In VS Code, install the generated `.vsix` using **Extensions: Install from
VSIX...**. The packaged Extension does not require Python on the user's
computer. Physical instrument access still requires a compatible VISA
runtime/backend installed on that computer. Set `dsox1102g.connectionMode` to
`demo` to explore the dashboard without VISA hardware.

The Extension adds a DSOX1102G icon to the Activity Bar. Select it, then use
**Open Scope Dashboard** in the Scope Tools side view. The existing command
palette entry remains available.

In the dashboard's **Waveform** tab, select **Pop Out** to open a larger
waveform editor beside the dashboard. The detached view follows waveform
captures and live updates initiated from the dashboard. Select **Dock** in
either view, or close the detached editor, to return the plot to the dashboard.

## Use the VS Code Agent

The Extension contributes tools to VS Code Chat/Agent:

- **Read Scope Status**: channel scales, timebase, and instrument error.
- **Measure Scope Signal**: Vpp and frequency for channel 1 or 2.
- **Read Scope Settings**: channel vertical scale and horizontal timebase.
- **Apply Scope Settings**: change a channel's vertical scale, the timebase, or
  both. Unspecified values remain unchanged.

Open the dashboard, select the physical VISA backend/resource, then ask the
Agent about the scope. VS Code asks for confirmation before an Extension tool
runs. Applying settings writes to the physical instrument and requires a
separate confirmation for every call; the confirmation shows the selected
resource and requested values. The resource must exactly match the one selected
in the dashboard, which is checked again after confirmation. Demo mode is not
available to these hardware tools; switch `dsox1102g.connectionMode` to `visa`
and select a physical instrument in the dashboard.
These tools require VS Code 1.100 or later.

For example, ask: **"Set CH1 to 2 V/div and leave the timebase unchanged."**
If the selected VISA resource is not already known in the conversation, the
Agent should read the scope status first. Check the VS Code confirmation prompt
carefully before approving the instrument change.

The `dsox1102g.pythonPath` and `dsox1102g.bridgePath` settings are only for the
Extension Development Host; the packaged Windows x64 Extension launches its
bundled executable. The Python bridge source and tests live under
`vscode-extension/python`; it is an internal Extension component, not a
standalone Python UI or CLI.

Bridge diagnostics are available from **View → Output**, then select
**DSOX1102G VISA Bridge**. The bridge uses standard input/output for JSON
Lines messages; diagnostic output is sent to standard error.

## Settings value format

Some instruments return SCPI scale values with a leading plus sign and
scientific notation, for example `+1.00E+00` and `+200.0E-06`. These strings
are valid numeric values but are not accepted as-is by HTML number inputs, so
the dashboard normalizes them to ordinary numeric strings (such as `1` and
`0.0002`) when reading or applying settings.
