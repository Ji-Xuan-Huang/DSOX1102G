(() => {
  const vscode = acquireVsCodeApi();
  const canvas = document.getElementById("waveform-canvas");
  const status = document.getElementById("waveform-status");
  const info = document.getElementById("waveform-info");
  let waveform = null;

  function drawWaveform() {
    window.ScopeWaveformChart.draw(canvas, waveform);
  }

  window.addEventListener("message", (event) => {
    const message = event.data;
    if (message?.type !== "waveformUpdate") {
      return;
    }

    document.body.classList.toggle(
      "waveform-light",
      message.theme === "light",
    );
    waveform = message.waveform ?? null;
    if (!waveform) {
      info.textContent = "No waveform loaded.";
      status.textContent =
        "No waveform loaded. Fetch a waveform from the dashboard to display it here.";
      drawWaveform();
      return;
    }

    const channels = Object.keys(waveform.channels)
      .map((channel) => `CH${channel}`)
      .join(", ");
    info.textContent =
      `${channels} · ${waveform.timebaseScale} s/div · ${message.origin}`;
    status.textContent =
      "Waveform view is detached. Fetch and live updates are controlled from the dashboard.";
    drawWaveform();
  });

  document
    .getElementById("dock-waveform")
    .addEventListener("click", () => {
      vscode.postMessage({ command: "dockWaveform" });
    });
  window.addEventListener("resize", drawWaveform);

  drawWaveform();
  vscode.postMessage({ command: "ready" });
})();
