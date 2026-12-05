(() => {
  const vscode = acquireVsCodeApi();
  const pendingRequests = new Map();
  const state = {
    resource: "",
    backend: "",
    mode: "visa",
    busy: false,
    waveform: null,
    liveTimer: null,
    liveRequestActive: false,
    toastTimer: null,
  };

  const byId = (id) => document.getElementById(id);
  const statusMessage = byId("status-message");
  const toast = byId("toast");
  const backendSelect = byId("backend-select");
  const resourceSelect = byId("resource-select");
  const waveformCanvas = byId("waveform-canvas");

  function request(command, payload = {}) {
    const requestId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        pendingRequests.delete(requestId);
        reject(new Error("The extension did not respond in time."));
      }, 30000);
      pendingRequests.set(requestId, { resolve, reject, timeout });
      vscode.postMessage({ requestId, command, payload });
    });
  }

  window.addEventListener("message", (event) => {
    const response = event.data;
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
    ].forEach((id) => {
      byId(id).disabled = disabled;
    });
    byId("refresh-resources").disabled = state.busy;
    byId("toggle-live").disabled =
      !selectedResource() || (state.busy && state.liveTimer === null);
    byId("save-waveform").disabled = state.busy || !state.waveform;
    [
      "measurement-channel",
      "settings-channel",
      "channel-scale",
      "timebase-scale",
      "waveform-channel",
      "resource-select",
    ].forEach((id) => {
      byId(id).disabled = state.busy;
    });
    backendSelect.disabled = state.busy || backendSelect.options.length === 0;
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

  function drawWaveform() {
    const canvas = waveformCanvas;
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(bounds.width * pixelRatio));
    canvas.height = Math.max(1, Math.floor(bounds.height * pixelRatio));
    context.scale(pixelRatio, pixelRatio);
    context.clearRect(0, 0, bounds.width, bounds.height);

    const background = getComputedStyle(document.body).getPropertyValue(
      "--plot-background",
    );
    const gridColor = getComputedStyle(document.body).getPropertyValue(
      "--plot-grid",
    );
    const foreground = getComputedStyle(document.body).getPropertyValue(
      "--plot-label",
    );
    context.fillStyle = background;
    context.fillRect(0, 0, bounds.width, bounds.height);
    if (!state.waveform) {
      drawPlotGrid(context, bounds.width, bounds.height, gridColor, foreground);
      return;
    }

    const { channels, timebaseScale, timePosition } = state.waveform;
    const plot = {
      left: 58,
      right: bounds.width - 22,
      top: 18,
      bottom: bounds.height - 42,
    };
    if (plot.right <= plot.left || plot.bottom <= plot.top) {
      return;
    }
    const timeStart = timePosition - 5 * timebaseScale;
    const timeEnd = timePosition + 5 * timebaseScale;
    drawPlotGrid(
      context,
      bounds.width,
      bounds.height,
      gridColor,
      foreground,
      plot,
      timeStart,
      timeEnd,
    );

    for (const [channel, data] of Object.entries(channels)) {
      if (!data) {
        continue;
      }
      const color = channel === "1" ? "#d9a900" : "#31a7d8";
      const voltageMin = data.offset - 4 * data.scale;
      const voltageSpan = 8 * data.scale;
      context.beginPath();
      context.strokeStyle = color;
      context.lineWidth = 1.7;
      for (let index = 0; index < data.volts.length; index += 1) {
        const x =
          plot.left +
          ((data.times[index] - timeStart) / (timeEnd - timeStart)) *
            (plot.right - plot.left);
        const y =
          plot.top +
          ((voltageMin + 8 * data.scale - data.volts[index]) / voltageSpan) *
            (plot.bottom - plot.top);
        if (index === 0) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }
      context.stroke();
    }
  }

  function drawPlotGrid(
    context,
    width,
    height,
    gridColor,
    labelColor,
    plot,
    timeStart,
    timeEnd,
  ) {
    const bounds = plot || {
      left: 58,
      right: width - 22,
      top: 18,
      bottom: height - 42,
    };
    context.strokeStyle = gridColor;
    context.lineWidth = 1;
    context.font = "11px sans-serif";
    context.fillStyle = labelColor;
    context.textAlign = "center";
    for (let division = 0; division <= 10; division += 1) {
      const x =
        bounds.left +
        ((bounds.right - bounds.left) * division) / 10;
      context.beginPath();
      context.moveTo(x, bounds.top);
      context.lineTo(x, bounds.bottom);
      context.stroke();
      if (division % 2 === 0) {
        const label =
          typeof timeStart === "number" && typeof timeEnd === "number"
            ? (
                timeStart +
                ((timeEnd - timeStart) * division) / 10
              ).toExponential(1)
            : String(division - 5);
        context.fillText(label, x, bounds.bottom + 16);
      }
    }
    for (let division = 0; division <= 8; division += 1) {
      const y =
        bounds.top +
        ((bounds.bottom - bounds.top) * division) / 8;
      context.beginPath();
      context.moveTo(bounds.left, y);
      context.lineTo(bounds.right, y);
      context.stroke();
    }
    context.strokeStyle = gridColor;
    context.strokeRect(
      bounds.left,
      bounds.top,
      bounds.right - bounds.left,
      bounds.bottom - bounds.top,
    );
    context.save();
    context.translate(16, (bounds.top + bounds.bottom) / 2);
    context.rotate(-Math.PI / 2);
    context.textAlign = "center";
    context.fillText("Voltage (V)", 0, 0);
    context.restore();
    context.textAlign = "center";
    context.fillText("Time (s)", (bounds.left + bounds.right) / 2, height - 8);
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
  byId("read-measurements").addEventListener("click", readMeasurements);
  byId("read-settings").addEventListener("click", readSettings);
  byId("apply-settings").addEventListener("click", applySettings);
  byId("fetch-waveform").addEventListener("click", () => fetchWaveform());
  byId("toggle-live").addEventListener("click", toggleLive);
  byId("save-waveform").addEventListener("click", saveWaveform);
  resourceSelect.addEventListener("change", () => {
    state.resource = resourceSelect.value;
    updateControls();
    syncActiveInstrument().catch((error) => {
      const message = error instanceof Error ? error.message : String(error);
      showToast(message, true);
    });
  });
  backendSelect.addEventListener("change", () => {
    state.backend = backendSelect.value;
    state.resource = "";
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
  initialize();
})();
