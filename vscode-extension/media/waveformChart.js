(() => {
  function draw(canvas, waveform) {
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(bounds.width * pixelRatio));
    canvas.height = Math.max(1, Math.floor(bounds.height * pixelRatio));
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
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
    const channel1Color = getComputedStyle(document.body).getPropertyValue(
      "--channel-1",
    );
    const channel2Color = getComputedStyle(document.body).getPropertyValue(
      "--channel-2",
    );
    context.fillStyle = background;
    context.fillRect(0, 0, bounds.width, bounds.height);
    if (!waveform) {
      drawPlotGrid(context, bounds.width, bounds.height, gridColor, foreground);
      return;
    }

    const { channels, timebaseScale, timePosition } = waveform;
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
      const color = channel === "1" ? channel1Color : channel2Color;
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

  window.ScopeWaveformChart = { draw };
})();
