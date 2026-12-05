# DSOX1102G Scope Tools Extension

This VS Code Extension opens a Webview dashboard for oscilloscope status,
measurements, settings, and waveform display.

The Extension supports two modes:

- **VISA** (default): starts the bundled Python JSON Lines bridge and calls the
  shared `ScopeApplication` and `ScopeService` used by the Tkinter UI.
- **Demo**: uses simulated data only and does not communicate with a physical
  instrument.

## Run in VS Code

1. Install Node.js/npm and Python.
2. Install the project Python dependencies into the interpreter you intend to
   use, for example from the repository root:

   ```powershell
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   ```

3. Ensure the selected Python interpreter can access the installed VISA
   runtime/backend and the oscilloscope.
4. Open the `vscode-extension` folder in VS Code.
5. Run `npm install`, then `npm run compile`. The compile step copies the
   shared Python bridge and application/service modules into Extension
   resources.
6. Press F5 to launch the Extension Development Host.
7. Run **DSOX1102G: Open Scope Dashboard** from the Command Palette.
8. Select a PyVISA backend and instrument resource, then test read-only
   operations such as **Read status** before using settings controls.

The default `dsox1102g.pythonPath` assumes the repository's `.venv` is next to
the `vscode-extension` folder. If using another interpreter, set
`dsox1102g.pythonPath` in VS Code settings. Set `dsox1102g.connectionMode` to
`demo` to use simulated data instead.

Python bridge diagnostics are available from **View → Output**, then select
**DSOX1102G Python Bridge**. The bridge uses standard input/output for JSON
Lines messages; Python diagnostic output is sent to standard error.

## Settings value format

Some instruments return SCPI scale values with a leading plus sign and
scientific notation, for example `+1.00E+00` and `+200.0E-06`. These strings
are valid numeric values but are not accepted as-is by HTML number inputs, so
the dashboard normalizes them to ordinary numeric strings (such as `1` and
`0.0002`) when reading or applying settings.
