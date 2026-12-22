/**
 * Lightweight Interactive 3D Orthographic Visitor Globe
 * Zero external dependencies; crisp Retina canvas rendering.
 */
(function () {
  "use strict";

  // Simplified continental landmass polygons ([lon, lat] degrees)
  const LANDMASSES = [
    // Eurasia (simplified silhouette)
    [
      [-9, 36], [-9, 43], [-1, 43], [-4, 48], [2, 51], [8, 54], [10, 58],
      [5, 61], [15, 68], [28, 71], [42, 68], [60, 70], [80, 73], [105, 76],
      [135, 72], [170, 67], [176, 62], [162, 59], [160, 51], [142, 54],
      [136, 44], [129, 39], [126, 35], [122, 40], [118, 39], [122, 37],
      [120, 34], [122, 31], [121, 25], [116, 22], [114, 22.3], [108, 21],
      [109, 12], [104, 10], [101, 13], [103.8, 1.4], [100, 5], [98, 16],
      [92, 22], [88, 22], [80, 13], [77, 8], [72, 21], [67, 25], [60, 25],
      [56, 22], [50, 29], [56, 26], [60, 22], [52, 16], [44, 13], [35, 29],
      [35, 36], [27, 37], [23, 38], [18, 41], [13, 45], [8, 44], [3, 42],
      [-5, 36]
    ],
    // Japan
    [
      [130, 31], [136, 34], [141, 36], [141, 41], [145, 44], [141, 45],
      [139, 40], [135, 36], [131, 34]
    ],
    // Taiwan
    [
      [120.2, 22.5], [121.6, 25.1], [121.9, 24.4], [120.8, 21.9]
    ],
    // Philippines
    [
      [120, 18], [122.5, 18], [126, 8], [123, 6], [121, 13]
    ],
    // Sumatra & Java (Maritime SE Asia)
    [
      [95.5, 5.5], [99, 3], [105.5, -5.8], [114, -8.3], [114, -7.2], [104, -4], [97, 2]
    ],
    // Borneo
    [
      [109.5, 1.5], [115, 5.5], [119, 5], [118, 0.5], [115, -3.5], [110, -2.5]
    ],
    // UK & Ireland
    [
      [-5, 50], [1.5, 51], [1.5, 53], [-3, 58.5], [-6, 56], [-5, 51]
    ],
    // Africa
    [
      [-17, 15], [-13, 28], [-6, 35], [10, 37], [25, 32], [33, 31],
      [43, 12], [51, 11], [41, -2], [40, -15], [35, -25], [28, -33],
      [18, -34], [12, -18], [9, 4], [-5, 5], [-15, 11]
    ],
    // Madagascar
    [
      [44, -25], [47, -25], [50, -13], [48, -13], [44, -20]
    ],
    // Australia
    [
      [114, -22], [123, -17], [131, -12], [136, -12], [142, -11],
      [146, -18], [153, -27], [150, -37], [140, -38], [131, -32],
      [115, -34], [113, -26]
    ],
    // New Zealand
    [
      [167, -46], [174, -41], [178, -37], [174, -35], [171, -43]
    ],
    // North America
    [
      [-166, 65], [-156, 71], [-135, 70], [-110, 69], [-92, 63], [-78, 62],
      [-64, 59], [-55, 52], [-60, 46], [-70, 42], [-75, 35], [-81, 25],
      [-83, 29], [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-83, 10],
      [-79, 8], [-85, 10], [-93, 15], [-105, 20], [-110, 24], [-117, 32],
      [-124, 42], [-125, 49], [-136, 58], [-152, 60], [-162, 56]
    ],
    // Greenland
    [
      [-52, 60], [-42, 60], [-20, 72], [-22, 81], [-55, 82], [-72, 76], [-56, 66]
    ],
    // South America
    [
      [-80, 9], [-72, 12], [-61, 10], [-50, 1], [-35, -6], [-38, -14],
      [-41, -23], [-53, -34], [-65, -42], [-68, -54], [-74, -52],
      [-72, -38], [-71, -18], [-81, -5]
    ]
  ];

  const DEG = Math.PI / 180;

  function project(lonDeg, latDeg, rotLon, rotLat, radius, cx, cy) {
    const lon = lonDeg * DEG;
    const lat = latDeg * DEG;
    const lam0 = rotLon * DEG;
    const phi0 = rotLat * DEG;

    const cosLat = Math.cos(lat);
    const sinLat = Math.sin(lat);
    const cosPhi0 = Math.cos(phi0);
    const sinPhi0 = Math.sin(phi0);
    const dLon = lon - lam0;
    const cosDLon = Math.cos(dLon);

    const z = sinPhi0 * sinLat + cosPhi0 * cosLat * cosDLon;
    const x = cx + radius * cosLat * Math.sin(dLon);
    const y = cy - radius * (cosPhi0 * sinLat - sinPhi0 * cosLat * cosDLon);

    return { x, y, z, visible: z > 0 };
  }

  window.initVisitorGlobe = function initVisitorGlobe(container, locations) {
    const wrap = document.createElement("div");
    wrap.className = "globe-card";

    const canvasWrap = document.createElement("div");
    canvasWrap.className = "globe-canvas-wrap";

    const canvas = document.createElement("canvas");
    canvas.className = "globe-canvas";
    canvas.setAttribute("aria-label", "Interactive visitor globe highlighting " + locations.map(function (l) { return l.name; }).join(", "));

    const tooltip = document.createElement("div");
    tooltip.className = "globe-tooltip";

    canvasWrap.appendChild(canvas);
    canvasWrap.appendChild(tooltip);

    const meta = document.createElement("div");
    meta.className = "visitor-meta";

    const chipsWrap = document.createElement("div");
    chipsWrap.className = "visitor-locations";

    const hint = document.createElement("p");
    hint.className = "visitor-hint";
    hint.textContent = "Drag globe to explore · Click a location to focus";

    meta.appendChild(chipsWrap);
    meta.appendChild(hint);

    wrap.appendChild(canvasWrap);
    wrap.appendChild(meta);
    container.appendChild(wrap);

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Start centered on East & Southeast Asia so Singapore & Hong Kong are front-and-center
    let rotLon = 109;
    let rotLat = 15;
    let targetLon = null;
    let targetLat = null;
    let dragging = false;
    let hovered = false;
    let lastX = 0;
    let lastY = 0;
    let focusedIndex = -1;
    let pinScreens = [];

    const chips = locations.map(function (loc, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "visitor-chip";
      btn.innerHTML = '<span class="visitor-dot" aria-hidden="true"></span><span>' + loc.name + "</span>";
      btn.addEventListener("click", function () {
        focusedIndex = idx;
        targetLon = loc.lon;
        targetLat = Math.max(-40, Math.min(45, loc.lat + 4));
        chips.forEach(function (c, i) {
          c.classList.toggle("is-focused", i === idx);
        });
      });
      chipsWrap.appendChild(btn);
      return btn;
    });

    function resize() {
      const rect = canvasWrap.getBoundingClientRect();
      const size = Math.max(180, Math.round(rect.width || 248));
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return size;
    }

    let size = resize();
    window.addEventListener("resize", function () {
      size = resize();
    });

    function drawGraticule(radius, cx, cy) {
      ctx.strokeStyle = "rgba(100, 116, 139, 0.14)";
      ctx.lineWidth = 0.8;

      // Parallels
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let penDown = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lon, lat, rotLon, rotLat, radius, cx, cy);
          if (p.visible) {
            if (!penDown) {
              ctx.moveTo(p.x, p.y);
              penDown = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
      }

      // Meridians
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let penDown = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = project(lon, lat, rotLon, rotLat, radius, cx, cy);
          if (p.visible) {
            if (!penDown) {
              ctx.moveTo(p.x, p.y);
              penDown = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
      }
    }

    function drawLand(radius, cx, cy) {
      ctx.fillStyle = "#a8bdd4";
      ctx.strokeStyle = "#83a0bf";
      ctx.lineWidth = 0.85;
      ctx.lineJoin = "round";

      LANDMASSES.forEach(function (poly) {
        const projected = [];
        let visibleCount = 0;

        for (let i = 0; i < poly.length; i++) {
          const pt = poly[i];
          const p = project(pt[0], pt[1], rotLon, rotLat, radius, cx, cy);
          if (p.z > -0.08) visibleCount++;
          projected.push(p);
        }

        if (visibleCount < 2) return;

        ctx.beginPath();
        let started = false;
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i];
          // Clamp slightly back-facing edge vertices onto the horizon circle for smooth limb clipping
          let px = p.x;
          let py = p.y;
          if (p.z <= 0) {
            const dx = px - cx;
            const dy = py - cy;
            const len = Math.hypot(dx, dy) || 1;
            px = cx + (dx / len) * radius;
            py = cy + (dy / len) * radius;
          }
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    }

    function render(now) {
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.455;

      // Smooth focus animation or gentle auto-drift
      if (targetLon !== null && targetLat !== null) {
        let diffLon = targetLon - rotLon;
        while (diffLon > 180) diffLon -= 360;
        while (diffLon < -180) diffLon += 360;
        const diffLat = targetLat - rotLat;
        rotLon += diffLon * 0.1;
        rotLat += diffLat * 0.1;
        if (Math.abs(diffLon) < 0.25 && Math.abs(diffLat) < 0.25) {
          rotLon = targetLon;
          rotLat = targetLat;
          targetLon = null;
          targetLat = null;
        }
      } else if (!dragging && !hovered) {
        rotLon = ((rotLon + 0.08 + 180) % 360) - 180;
      }

      ctx.clearRect(0, 0, size, size);

      // Soft ambient shadow beneath globe
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy + radius + 7, radius * 0.62, 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(15, 23, 42, 0.06)";
      ctx.fill();
      ctx.restore();

      // Clip to globe sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Ocean gradient
      const ocean = ctx.createRadialGradient(
        cx - radius * 0.32,
        cy - radius * 0.32,
        radius * 0.08,
        cx,
        cy,
        radius * 1.05
      );
      ocean.addColorStop(0, "#f5f9ff");
      ocean.addColorStop(0.55, "#e4eef9");
      ocean.addColorStop(1, "#cadbf0");
      ctx.fillStyle = ocean;
      ctx.fillRect(0, 0, size, size);

      drawGraticule(radius, cx, cy);
      drawLand(radius, cx, cy);

      // Inner atmospheric rim
      const rim = ctx.createRadialGradient(cx, cy, radius * 0.78, cx, cy, radius);
      rim.addColorStop(0, "rgba(255, 255, 255, 0)");
      rim.addColorStop(1, "rgba(30, 90, 168, 0.11)");
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, size, size);

      // Visitor pins
      const pulse = (Math.sin(now * 0.0038) + 1) / 2;
      pinScreens = [];

      locations.forEach(function (loc, idx) {
        const p = project(loc.lon, loc.lat, rotLon, rotLat, radius, cx, cy);
        if (!p.visible) return;

        pinScreens.push({ loc: loc, x: p.x, y: p.y });
        const isFocused = idx === focusedIndex;

        // Animated pulse halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, (isFocused ? 8.5 : 6.5) + pulse * 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(220, 76, 62, " + (0.28 - pulse * 0.2) + ")";
        ctx.fill();

        // Crisp white ring + coral-red dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, isFocused ? 5.2 : 4.3, 0, Math.PI * 2);
        ctx.fillStyle = "#dc4c3e";
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        // Compact label when comfortably on front hemisphere
        if (p.z > 0.32) {
          ctx.font = '600 11px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          const textWidth = ctx.measureText(loc.name).width;
          const labelX = p.x + 8;
          const labelY = p.y - 6;

          ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
          const padX = 5;
          const boxH = 17;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(labelX - padX, labelY - 12, textWidth + padX * 2, boxH, 4);
          } else {
            ctx.rect(labelX - padX, labelY - 12, textWidth + padX * 2, boxH);
          }
          ctx.fill();

          ctx.fillStyle = "#1e293b";
          ctx.fillText(loc.name, labelX, labelY);
        }
      });

      ctx.restore();

      // Subtle outer sphere outline
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      requestAnimationFrame(render);
    }

    canvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      targetLon = null;
      targetLat = null;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", function (e) {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        rotLon = ((rotLon - dx * 0.45 + 180) % 360) - 180;
        rotLat = Math.max(-55, Math.min(55, rotLat + dy * 0.4));
        lastX = e.clientX;
        lastY = e.clientY;
        tooltip.classList.remove("is-visible");
        return;
      }

      let found = null;
      for (let i = 0; i < pinScreens.length; i++) {
        const ps = pinScreens[i];
        if (Math.hypot(mx - ps.x, my - ps.y) < 14) {
          found = ps;
          break;
        }
      }

      if (found) {
        tooltip.textContent = found.loc.name;
        tooltip.style.left = found.x + "px";
        tooltip.style.top = found.y + "px";
        tooltip.classList.add("is-visible");
      } else {
        tooltip.classList.remove("is-visible");
      }
    });

    canvas.addEventListener("pointerup", function (e) {
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    });

    canvas.addEventListener("pointerenter", function () {
      hovered = true;
    });

    canvas.addEventListener("pointerleave", function () {
      hovered = false;
      dragging = false;
      tooltip.classList.remove("is-visible");
    });

    requestAnimationFrame(render);
  };
})();
