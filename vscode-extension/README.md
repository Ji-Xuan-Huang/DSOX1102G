# DSOX1102G Scope Tools Extension

This VS Code Extension opens a Webview dashboard for oscilloscope status,
measurements, settings, and waveform display.

The current dashboard runs against a clearly labelled simulated backend. It
does not communicate with a physical instrument. The `ScopeBackend` interface
is the boundary for adding the Python VISA bridge in a later step.

## Run in VS Code

1. Install Node.js and npm.
2. Open the `vscode-extension` folder in VS Code.
3. Run `npm install`, then `npm run compile`.
4. Press F5 to launch the Extension Development Host.
5. Run **DSOX1102G: Open Scope Dashboard** from the Command Palette.

Use the **Demo (simulated)** backend to explore the UI. No VISA driver or
oscilloscope is needed for this preview.
