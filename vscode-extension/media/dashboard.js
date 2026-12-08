(() => {
  const vscode = acquireVsCodeApi();
  const pendingRequests = new Map();
  const state = {
    resource: "",
    backend: "",
    mode: "visa",
    busy: false,
    acquisitionState: "unknown",
    waveform: null,
    waveformTheme: "dark",
    waveformPoppedOut: false,
    liveTimer: null,
    liveRequestActive: false,
    toastTimer: null,
  };
  const persistedState = vscode.getState();
  if (
    typeof persistedState === "object" &&
    persistedState !== null &&
    "waveformTheme" in persistedState &&
    (persistedState.waveformTheme === "dark" ||
      persistedState.waveformTheme === "light")
  ) {
    state.waveformTheme = persistedState.waveformTheme;
  }

  const byId = (id) => document.getElementById(id);
  const statusMessage = byId("status-message");
  const toast = byId("toast");
  const backendSelect = byId("backend-select");
  const resourceSelect = byId("resource-select");
  const waveformCanvas = byId("waveform-canvas");

  function request(command, payload = {}, timeoutMs = 30000) {
    const requestId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        pendingRequests.delete(requestId);
        reject(new Error("The extension did not respond in time."));
      }, timeoutMs);
      pendingRequests.set(requestId, { resolve, reject, timeout });
      vscode.postMessage({ requestId, command, payload });
    });
  }

  window.addEventListener("message", (event) => {
    const response = event.data;
    if (response?.type === "waveformPanelState") {
      state.waveformPoppedOut = response.poppedOut === true;
      byId("plot-card").classList.toggle("is-detached", state.waveformPoppedOut);
      byId("waveform-popout-notice").hidden = !state.waveformPoppedOut;
      byId("waveform-view-toggle").textContent = state.waveformPoppedOut
        ? "Dock"
        : "Pop Out";
      if (!state.waveformPoppedOut && !byId("panel-waveform").hidden) {
        drawWaveform();
      }
      return;
    }
    if (!response || typeof response.requestId !== "string") {
      return;
    }
    const pending = pendingRequests.get(response.requestId);
    if (!pending) {
      return;
    }
    window.clearTimeout(pending.timeout);
    pendingRequests.delete(response.requestId);
    if (response.ok) {
      pending.resolve(response.data);
    } else {
      pending.reject(new Error(response.error || "The operation failed."));
    }
  });

  function setStatus(message) {
    statusMessage.textContent = message;
  }

  function showToast(message, isError = false) {
    toast.textContent = message;
    toast.classList.toggle("error", isError);
    toast.hidden = false;
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3500);
  }

  function applyWaveformTheme(syncDetachedView = false) {
    const isDark = state.waveformTheme === "dark";
    document.body.classList.toggle("waveform-light", !isDark);
    const button = byId("waveform-theme-toggle");
    button.textContent = `Background: ${isDark ? "Black" : "White"}`;
    button.title = `Switch to ${isDark ? "white" : "black"} background`;
    button.setAttribute("aria-pressed", String(isDark));
    vscode.setState({ waveformTheme: state.waveformTheme });
    drawWaveform();
    if (syncDetachedView) {
      void request("setWaveformTheme", { theme: state.waveformTheme }).catch(
        (error) => {
          const message = error instanceof Error ? error.message : String(error);
          showToast(message, true);
        },
      );
    }
  }

  function selectedResource() {
    return resourceSelect.value;
  }

  async function syncActiveInstrument() {
    await request("selectInstrument", {
      backend: state.backend,
      resource: selectedResource(),
    });
  }

  function dataOrigin() {
    return state.mode === "demo" ? "simulated data" : "instrument";
  }

  function updateControls() {
    const disabled = state.busy || !selectedResource() || !state.backend;
    [
      "read-status",
      "read-measurements",
      "read-settings",
      "apply-settings",
      "fetch-waveform",
      "toggle-live",
      "read-trigger",
      "apply-trigger",
      "capture-screen",
    ].forEach((id) => {
      byId(id).disabled = disabled;
    });
    byId("refresh-resources").disabled = state.busy;
    byId("toggle-live").disabled =
      !selectedResource() || (state.busy && state.liveTimer === null);
    byId("save-waveform").disabled = state.busy || !state.waveform;
    byId("capture-screen").disabled = disabled || state.mode === "demo";
    byId("waveform-view-toggle").disabled = state.busy;
    [
      "measurement-channel",
      "settings-channel",
      "channel-scale",
      "timebase-scale",
      "waveform-channel",
      "trigger-source",
      "trigger-slope",
      "trigger-level",
      "resource-select",
    ].forEach((id) => {
      byId(id).disabled = state.busy;
    });
    backendSelect.disabled = state.busy || backendSelect.options.length === 0;
    updateAcquisitionControls();
  }

  function updateAcquisitionControls() {
    const unavailable = state.busy || !selectedResource() || !state.backend;
    byId("acq-run").disabled = unavailable || state.acquisitionState === "running";
    byId("acq-stop").disabled = unavailable || state.acquisitionState === "stopped";
    byId("acq-single").disabled = unavailable;
    byId("acquisition-state").textContent = {
      unknown: "Acquisition state unknown",
      running: "Run command sent",
      stopped: "Stop command sent",
      single: "Single command sent",
    }[state.acquisitionState];
    byId("acquisition-indicator").classList.toggle("unknown", state.acquisitionState === "unknown");
    byId("acquisition-indicator").classList.toggle("single", state.acquisitionState === "single");
  }

  async function runAction(label, operation) {
    if (state.busy) {
      return;
    }
    if (!selectedResource()) {
      showToast("Select an instrument resource first.", true);
      return;
    }
    state.busy = true;
    updateControls();
    setStatus(`${label}…`);
    try {
      const result = await operation();
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setStatus(`${label} failed`);
      showToast(message, true);
      return undefined;
    } finally {
      state.busy = false;
      updateControls();
    }
  }

  function formatMeasurement(value, unit) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue) || Math.abs(numericValue) >= 1e36) {
      return "N/A";
    }
    return `${value} ${unit}`;
  }

  function formatScale(value) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) {
      return String(value);
    }
    return numericValue.toPrecision(3).replace(/\.?0+e/, "e");
  }

  function normalizeScale(value, label) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue) || numericValue <= 0) {
      throw new Error(`Instrument returned an invalid ${label}.`);
    }
    return String(numericValue);
  }

  async function refreshResources() {
    if (state.busy) {
      return;
    }
    state.busy = true;
    updateControls();
    setStatus("Refreshing instrument resources…");
    try {
      if (!state.backend) {
        throw new Error("No VISA backend is available.");
      }
      const resources = await request("listResources", {
        backend: state.backend,
      });
      resourceSelect.replaceChildren();
      for (const resource of resources) {
        const option = document.createElement("option");
        option.value = resource.address;
        option.textContent = resource.label;
        resourceSelect.append(option);
      }
      state.resource = resourceSelect.value;
      await syncActiveInstrument();
      const selectedLabel = backendSelect.selectedOptions[0]?.textContent ?? state.backend;
      setStatus(
        state.resource
          ? `${selectedLabel} ready · ${resourceSelect.value}`
          : "No instrument resources found",
      );
      showToast(
        state.resource
          ? `Loaded ${dataOrigin()} resource.`
          : "No instrument resources are available.",
        !state.resource,
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setStatus("Could not load instrument resources");
      showToast(message, true);
    } finally {
      state.busy = false;
      updateControls();
    }
  }

  async function readStatus() {
    const backend = state.backend;
    const result = await runAction("Reading status", () =>
      request("readStatus", { backend, resource: selectedResource() }),
    );
    if (!result) {
      return;
    }
    byId("status-ch1").textContent = formatScale(result.channel1Scale);
    byId("status-ch2").textContent = formatScale(result.channel2Scale);
    byId("channel-preview-ch1").textContent = `${formatScale(result.channel1Scale)} V/div`;
    byId("channel-preview-ch2").textContent = `${formatScale(result.channel2Scale)} V/div`;
    byId("status-timebase").textContent = formatScale(result.timebaseScale);
    byId("status-idn").textContent = result.instrumentId;
    byId("status-idn").classList.remove("muted");
    byId("status-error").textContent = result.instrumentError;
    byId("status-error").classList.toggle(
      "error-text",
      !result.instrumentError.startsWith("0,"),
    );
    setStatus(`Status read · ${dataOrigin()}`);
  }

  async function setAcquisitionState(action) {
    const labels = { run: "Starting acquisition", stop: "Stopping acquisition", single: "Sending single command" };
    const backend = state.backend;
    const result = await runAction(labels[action], () =>
      request("setAcquisitionState", {
        backend,
        resource: selectedResource(),
        action,
      }),
    );
    if (result === undefined) {
      return;
    }
    state.acquisitionState = action === "run" ? "running" : action === "stop" ? "stopped" : "single";
    updateAcquisitionControls();
    const actionLabel = action === "run" ? "Run" : action === "stop" ? "Stop" : "Single";
    setStatus(`${actionLabel} command sent · ${dataOrigin()}`);
  }

  async function readTriggerSettings() {
    const backend = state.backend;
    const result = await runAction("Reading trigger settings", () =>
      request("readTriggerSettings", { backend, resource: selectedResource() }),
    );
    if (!result) return;
    byId("trigger-source").value = result.source;
    byId("trigger-slope").value = result.slope;
    byId("trigger-level").value = result.level;
    setStatus(`Trigger settings read · ${result.mode} · ${dataOrigin()}`);
  }

  function confirmTriggerChange() {
    const dialog = byId("settings-confirm");
    byId("confirmation-text").textContent =
      `Set edge trigger to CH${byId("trigger-source").value}, ` +
      `${byId("trigger-slope").selectedOptions[0].textContent.toLowerCase()} edge, ` +
      `${byId("trigger-level").value} V?`;
    dialog.querySelector("h2").textContent = "Apply trigger settings?";
    byId("confirm-settings").textContent = "Apply trigger";
    return new Promise((resolve) => {
      const onClose = () => {
        dialog.removeEventListener("close", onClose);
        dialog.querySelector("h2").textContent = "Apply oscilloscope settings?";
        byId("confirm-settings").textContent = "Apply settings";
        resolve(dialog.returnValue === "confirm");
      };
      dialog.addEventListener("close", onClose);
      dialog.showModal();
    });
  }

  async function applyTriggerSettings() {
    const levelText = byId("trigger-level").value.trim();
    const level = Number(levelText);
    if (!levelText || !Number.isFinite(level)) {
      showToast("Trigger level must be a finite number.", true);
      return;
    }
    if (!(await confirmTriggerChange())) {
      setStatus("Trigger change cancelled");
      return;
    }
    const backend = state.backend;
    const source = byId("trigger-source").value;
    const slope = byId("trigger-slope").value;
    const result = await runAction("Applying trigger settings", () =>
      request("applyTriggerSettings", {
        backend,
        resource: selectedResource(),
        source,
        slope,
        level,
      }),
    );
    if (!result) return;
    byId("trigger-source").value = result.source;
    byId("trigger-slope").value = result.slope;
    byId("trigger-level").value = result.level;
    setStatus(`Edge trigger applied · CH${result.source} · ${dataOrigin()}`);
  }

  async function readMeasurements() {
    const channel = byId("measurement-channel").value;
    const backend = state.backend;
    const result = await runAction("Measuring signal", () =>
      request("readMeasurements", {
        backend,
        resource: selectedResource(),
        channel,
      }),
    );
    if (!result) {
      return;
    }
    byId("measurement-vpp").textContent = formatMeasurement(result.vpp, "V");
    byId("measurement-frequency").textContent = formatMeasurement(
      result.frequency,
      "Hz",
    );
    byId("measurement-hint").textContent =
      `CH${channel} · ${dataOrigin()}`;
    setStatus(`Measurements complete · ${dataOrigin()}`);
  }

  async function readSettings() {
    const channel = byId("settings-channel").value;
    const backend = state.backend;
    const result = await runAction("Reading settings", () =>
      request("readSettings", {
        backend,
        resource: selectedResource(),
        channel,
      }),
    );
    if (!result) {
      return;
    }
    const channelScale = normalizeScale(result.channelScale, "channel scale");
    const timebaseScale = normalizeScale(result.timebaseScale, "timebase scale");
    byId("channel-scale").value = channelScale;
    byId("timebase-scale").value = timebaseScale;
    byId("status-timebase").textContent = formatScale(timebaseScale);
    byId(`channel-preview-ch${channel}`).textContent = `${formatScale(channelScale)} V/div`;
    setStatus(`Settings read · CH${channel} · ${dataOrigin()}`);
  }

  function prepareSettingsChange() {
    const channel = byId("settings-channel").value;
    const channelScaleText = byId("channel-scale").value.trim();
    const timebaseScaleText = byId("timebase-scale").value.trim();
    const channelScale = Number(channelScaleText);
    const timebaseScale = Number(timebaseScaleText);
    if (!channelScaleText || !Number.isFinite(channelScale) || channelScale <= 0) {
      throw new Error("Channel scale must be a positive finite number.");
    }
    if (!timebaseScaleText || !Number.isFinite(timebaseScale) || timebaseScale <= 0) {
      throw new Error("Timebase scale must be a positive finite number.");
    }
    return { channel, channelScale, timebaseScale };
  }

  function confirmSettingsChange(change) {
    const dialog = byId("settings-confirm");
    byId("confirmation-text").textContent =
      `Apply CH${change.channel} scale ${change.channelScale} V/div and ` +
      `${change.timebaseScale} s/div?`;
    return new Promise((resolve) => {
      const onClose = () => {
        dialog.removeEventListener("close", onClose);
        resolve(dialog.returnValue === "confirm");
      };
      dialog.addEventListener("close", onClose);
      dialog.showModal();
    });
  }

  async function applySettings() {
    let change;
    try {
      change = prepareSettingsChange();
    } catch (error) {
      showToast(error.message, true);
      return;
    }
    if (!(await confirmSettingsChange(change))) {
      setStatus("Settings change cancelled");
      return;
    }
    const backend = state.backend;
    const result = await runAction("Applying settings", () =>
      request("applySettings", {
        backend,
        resource: selectedResource(),
        ...change,
      }),
    );
    if (!result) {
      return;
    }
    const channelScale = normalizeScale(
      result.settings.channelScale,
      "channel scale",
    );
    const timebaseScale = normalizeScale(
      result.settings.timebaseScale,
      "timebase scale",
    );
    byId("channel-scale").value = channelScale;
    byId("timebase-scale").value = timebaseScale;
    byId(`channel-preview-ch${change.channel}`).textContent = `${formatScale(channelScale)} V/div`;
    byId("status-timebase").textContent = formatScale(timebaseScale);
    setStatus(`Settings applied · CH${change.channel} · ${dataOrigin()}`);
    if (!result.instrumentError.startsWith("0,")) {
      showToast(`Instrument reported: ${result.instrumentError}`, true);
    }
  }

  function selectedWaveformChannels() {
    const selection = byId("waveform-channel").value;
    return selection === "both" ? ["1", "2"] : [selection];
  }

  async function fetchWaveform(fromLiveUpdate = false) {
    if (state.liveRequestActive || state.busy) {
      return;
    }
    state.liveRequestActive = true;
    const backend = state.backend;
    const result = await runAction(
      fromLiveUpdate ? "Updating live waveform" : "Fetching waveform",
      () =>
        request("fetchWaveform", {
          backend,
          resource: selectedResource(),
          channels: selectedWaveformChannels(),
        }),
    );
    state.liveRequestActive = false;
    if (!result) {
      if (fromLiveUpdate) {
        stopLive();
      }
      return;
    }
    state.waveform = result;
    drawWaveform();
    const channelNames = Object.keys(result.channels)
      .map((channel) => `CH${channel}`)
      .join(", ");
    byId("waveform-info").textContent =
      `${channelNames} · ${result.timebaseScale} s/div · ${dataOrigin()}`;
    byId("save-waveform").disabled = false;
    setStatus(
      fromLiveUpdate
        ? `Live waveform updated · ${dataOrigin()}`
        : `Waveform captured · ${dataOrigin()}`,
    );
  }

  async function toggleWaveformView() {
    const command = state.waveformPoppedOut
      ? "dockWaveform"
      : "popOutWaveform";
    try {
      const result = await request(command);
      state.waveformPoppedOut = result?.poppedOut === true;
      byId("plot-card").classList.toggle("is-detached", state.waveformPoppedOut);
      byId("waveform-popout-notice").hidden = !state.waveformPoppedOut;
      byId("waveform-view-toggle").textContent = state.waveformPoppedOut
        ? "Dock"
        : "Pop Out";
      if (!state.waveformPoppedOut && !byId("panel-waveform").hidden) {
        drawWaveform();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      showToast(message, true);
    }
  }

  function drawWaveform() {
    window.ScopeWaveformChart.draw(waveformCanvas, state.waveform);
  }

  async function saveWaveform() {
    if (!state.waveform) {
      return;
    }
    const result = await runAction("Saving waveform", () =>
      request("saveWaveform", { waveform: state.waveform }),
    );
    if (!result) {
      return;
    }
    if (result.saved) {
      setStatus(`Waveform saved · ${result.fileName}`);
      showToast("Waveform CSV saved.");
    }
  }

  async function captureScreen() {
    const result = await runAction("Capturing oscilloscope screen", () =>
      request(
        "captureScreen",
        { backend: state.backend, resource: selectedResource() },
        300000,
      ),
    );
    if (!result) {
      return;
    }
    if (result.saved) {
      setStatus(`Screen image saved · ${result.fileName}`);
      showToast("Oscilloscope screen captured as PNG.");
    } else {
      setStatus("Screen capture cancelled");
    }
  }

  function toggleLive() {
    const button = byId("toggle-live");
    if (state.liveTimer !== null) {
      window.clearInterval(state.liveTimer);
      state.liveTimer = null;
      button.textContent = "Start live";
      setStatus("Live waveform stopped");
      return;
    }
    button.textContent = "Stop live";
    fetchWaveform(true);
    state.liveTimer = window.setInterval(() => fetchWaveform(true), 1000);
  }

  function stopLive() {
    if (state.liveTimer !== null) {
      window.clearInterval(state.liveTimer);
      state.liveTimer = null;
    }
    byId("toggle-live").textContent = "Start live";
  }

  function selectTab(tabName) {
    document.querySelectorAll(".tab").forEach((tab) => {
      const selected = tab.dataset.tab === tabName;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabName}`;
    });
    if (tabName === "waveform") {
      drawWaveform();
    }
  }

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => selectTab(tab.dataset.tab));
  });
  byId("refresh-resources").addEventListener("click", refreshResources);
  byId("read-status").addEventListener("click", readStatus);
  byId("acq-run").addEventListener("click", () => setAcquisitionState("run"));
  byId("acq-stop").addEventListener("click", () => setAcquisitionState("stop"));
  byId("acq-single").addEventListener("click", () => setAcquisitionState("single"));
  byId("read-trigger").addEventListener("click", readTriggerSettings);
  byId("apply-trigger").addEventListener("click", applyTriggerSettings);
  byId("read-measurements").addEventListener("click", readMeasurements);
  byId("read-settings").addEventListener("click", readSettings);
  byId("apply-settings").addEventListener("click", applySettings);
  byId("fetch-waveform").addEventListener("click", () => fetchWaveform());
  byId("waveform-theme-toggle").addEventListener("click", () => {
    state.waveformTheme = state.waveformTheme === "dark" ? "light" : "dark";
    applyWaveformTheme(true);
  });
  byId("waveform-view-toggle").addEventListener("click", toggleWaveformView);
  byId("toggle-live").addEventListener("click", toggleLive);
  byId("save-waveform").addEventListener("click", saveWaveform);
  byId("capture-screen").addEventListener("click", captureScreen);
  resourceSelect.addEventListener("change", () => {
    state.resource = resourceSelect.value;
    state.acquisitionState = "unknown";
    updateControls();
    syncActiveInstrument().catch((error) => {
      const message = error instanceof Error ? error.message : String(error);
      showToast(message, true);
    });
  });
  backendSelect.addEventListener("change", () => {
    state.backend = backendSelect.value;
    state.resource = "";
    state.acquisitionState = "unknown";
    refreshResources();
  });
  window.addEventListener("resize", drawWaveform);
  window.addEventListener("beforeunload", () => {
    if (state.liveTimer !== null) {
      window.clearInterval(state.liveTimer);
    }
  });

  async function initialize() {
    try {
      const info = await request("initialize");
      state.mode = info.mode;
      byId("mode-label").textContent = info.mode === "demo"
        ? "DEMO (SIMULATED)"
        : "PHYSICAL · VISA";
      byId("connection-notice").textContent = info.mode === "demo"
        ? "Demo backend: simulated data only; no bridge executable is running."
        : info.bridgeRuntime === "bundled-exe"
          ? "Bridge: bundled Windows x64 executable (Python runtime included). VISA runtime is installed separately. Settings changes affect the selected physical instrument."
          : "Bridge: development Python interpreter and source files. Settings changes affect the selected physical instrument.";
      byId("settings-warning").lastChild.textContent = info.mode === "demo"
        ? " Applying settings changes simulated values only."
        : " Applying settings sends commands to the physical oscilloscope.";
      byId("connection-status").lastChild.textContent = info.mode === "demo"
        ? "Demo ready"
        : "VISA backend ready";
      setStatus(info.mode === "demo" ? "Ready · simulated demo" : "Connecting to local PyVISA…");
      const backends = await request("listBackends");
      if (!Array.isArray(backends) || backends.length === 0) {
        throw new Error("No backends are available. Check the Python Bridge output and VISA installation.");
      }
      backendSelect.replaceChildren();
      for (const backend of backends) {
        const option = document.createElement("option");
        option.value = backend;
        option.textContent = state.mode === "demo"
          ? "Demo (simulated)"
          : backend;
        backendSelect.append(option);
      }
      state.backend = backendSelect.value;
      await refreshResources();
    } catch (error) {
      updateControls();
      const message = error instanceof Error ? error.message : String(error);
      setStatus("Dashboard initialization failed");
      showToast(message, true);
    }
  }

  updateControls();
  applyWaveformTheme(state.waveformTheme === "light");
  drawWaveform();
  initialize();
})();
