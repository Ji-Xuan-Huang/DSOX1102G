# DSOX1102G Scope Tools Extension

This VS Code Extension opens a Webview dashboard for oscilloscope status,
measurements, settings, waveform display, acquisition controls, and basic edge
trigger settings. Run, Stop, and Single send the corresponding SCPI acquisition
command to the selected physical instrument. Trigger controls read or apply
the edge source, slope, and level; applying them selects Edge trigger mode.
Demo mode simulates these controls without hardware.

## Dashboard layout and current scope

The dashboard is a single oscilloscope workbench rather than a set of separate
Overview, Measurements, Settings, and Waveform tabs. The waveform occupies the
main area, measurements sit below it, and instrument controls sit in a right
rail. When the editor becomes narrow, the rail moves below the waveform and
measurements. The connection selector and acquisition toolbar remain at the top.

The empty waveform canvas draws its grid as soon as the dashboard opens. The
grid uses a low contrast color so captured signals remain visually prominent.
Fetching a waveform, live updates, CSV export, and Pop Out/Dock continue to use
the same canvas and waveform data path.

### Available now

| Area | Dashboard controls | Behavior |
| --- | --- | --- |
| Connection | VISA backend, instrument resource, refresh | Selects the instrument used by the dashboard. The header identifies VISA or Demo mode. |
| Acquisition | Run, Stop, Single | Sends `:RUN`, `:STOP`, or `:SINGle` to the selected physical instrument. Demo mode simulates the command. The status text reports the last command sent; it does not poll the instrument's live acquisition state. |
| Trigger | Read / Apply, CH1 or CH2, rising or falling slope, level in volts | Reads or applies basic edge-trigger settings. Applying settings selects Edge mode and asks for confirmation before writing to the instrument. |
| Vertical and horizontal scale | Channel selector, V/div, s/div, Read / Apply | Reads and applies the selected channel scale and timebase. Applying settings asks for confirmation. |
| Measurements | Channel selector, Read measurements | Reads Vpp and frequency for CH1 or CH2. |
| Waveform | Display selector (defaults to Both), black/white background toggle (defaults to black), Fetch, Start live, Save CSV, Capture screen, Pop Out | Shows CH1 in yellow and CH2 in green to match the instrument. Fetches the selected channel or both channels, periodically refreshes while live mode is active, exports captured samples or the instrument display as PNG, or moves the plot into a separate editor. |
| Diagnostics | Expandable instrument status | Reads channel scales, timebase, instrument identity/resource, and one instrument error-queue entry. |

### Planned controls shown as previews

The channel cards show display toggles, coupling, and probe ratio as disabled
visual previews. Period and RMS measurement tiles are also previews. The
Acquire panel's acquisition type and average count are previews. These controls
do not send commands yet. Their presence describes the planned layout, not
implemented behavior.

### Screen capture

**Capture screen** is beside **Save CSV** in the Waveform toolbar. On a physical
VISA instrument, the extension asks for a local PNG path, reads the current
`:HARDcopy:INKSaver?` setting, temporarily sends `:HARDcopy:INKSaver OFF`, then
queries `:DISPlay:DATA? PNG, COLor` and reads the IEEE definite-length binary
block. It restores the previous Ink Saver setting before saving the decoded PNG.
This keeps the captured graticule background consistent with the black display
without changing the instrument's persistent setting. Cancelling the save
dialog sends no SCPI command. **Save CSV** exports fetched sample data, and the
Webview plot is a separate rendering. Demo mode reports that no physical
instrument display is available.

### Trigger command coverage

The current Trigger panel supports internal edge triggering on CH1 or CH2 with
positive or negative slope:

- Read: `:TRIGger:MODE?`, `:TRIGger:EDGE:SOURce?`,
  `:TRIGger:EDGE:SLOPe?`, and `:TRIGger:EDGE:LEVel? CHANnel<n>`.
- Apply: `:TRIGger:MODE EDGE`, `:TRIGger:EDGE:SOURce CHANnel<n>`,
  `:TRIGger:EDGE:SLOPe POSitive|NEGative`, and
  `:TRIGger:EDGE:LEVel <level>`.

External/line sources, alternate/either slopes, and non-edge trigger types are
outside this first implementation. A read that encounters a source or slope
the panel cannot represent reports an error rather than silently changing it.
Applying the panel's values deliberately switches the instrument to Edge mode.

### Acquisition command behavior

Run, Stop, and Single each open a VISA session for the selected resource, send
one SCPI command, and close the session. The Webview updates its display after
the bridge accepts the command. It does not query a separate acquisition-state
register, so the status means “command sent,” not a continuously verified
instrument state. Single-shot acquisition may finish on the instrument while
the dashboard continues to show that the Single command was sent.

The Trigger Apply flow uses the existing settings confirmation dialog. Run,
Stop, and Single are direct transport controls and do not show that settings
confirmation dialog.

### Development verification

The current workspace changes have been checked with `npm run compile`, Python
syntax compilation for the bridge/application/service, and `git diff --check`.
The physical Run/Stop/Single and Trigger write flows have not been exercised on
hardware as part of this change. Use the Demo mode to inspect the controls
without sending SCPI commands to an instrument.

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

In the dashboard's **Waveform** panel, select **Pop Out** to open a larger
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
