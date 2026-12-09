import {
  MATERIALS,
  poseFor,
  sectorAtAngle,
  rotationForSector,
  boundedPose,
} from "./optical-model.js";

/** One desk: the dial selects actual published material; the lens and drawing share positions. */
export function createOpticalDesk({ items, onSelect, onSpin }) {
  const $ = (id) => document.getElementById(id);
  const stage = $("stage"),
    world = $("desk-world"),
    clone = $("lens-world");
  const objects = [...world.querySelectorAll("[data-material]")];
  const wheel = $("spin-wheel"),
    rotor = $("wheel-rotor");
  const compact = matchMedia("(max-width:700px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let chapter = 0,
    composition = 0,
    focus = "map",
    poses = poseFor(0, 0, compact.matches),
    angle = 0;
  let settledIndex = 0,
    wheelDrag = null,
    objectDrag = null,
    suppressClick = false,
    animationFrame = 0,
    lineFrame = 0,
    animationGeneration = 0;
  let lensPosition = [72, 45];
  // Ten real sectors, indexed exactly like the published JSON. The fixed arrow is at twelve o'clock.
  const ns = "http://www.w3.org/2000/svg";
  rotor.replaceChildren();
  function svg(tag, attrs) {
    const el = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }
  rotor.append(
    svg("circle", {
      cx: 120,
      cy: 120,
      r: 103,
      fill: "#eeede6",
      stroke: "currentColor",
    }),
  );
  items.forEach((item, i) => {
    const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
    const g = svg("g", { "data-sector": i });
    g.append(
      svg("line", {
        x1: 120 + Math.cos(a) * 56,
        y1: 120 + Math.sin(a) * 56,
        x2: 120 + Math.cos(a) * 78,
        y2: 120 + Math.sin(a) * 78,
        stroke: "currentColor",
        "stroke-width": i % 2 ? 2 : 5,
      }),
    );
    const t = svg("text", {
      x: 120 + Math.cos(a) * 89,
      y: 124 + Math.sin(a) * 89,
      "text-anchor": "middle",
      "font-size": 10,
      "font-family": "monospace",
      fill: "currentColor",
    });
    t.textContent = String(i + 1).padStart(2, "0");
    g.append(t);
    rotor.append(g);
  });
  const hub = svg("circle", {
    cx: 120,
    cy: 120,
    r: 36,
    fill: "#eeede6",
    stroke: "currentColor",
  });
  const picked = svg("text", {
    x: 120,
    y: 130,
    "text-anchor": "middle",
    "font-size": 28,
    "font-weight": 700,
    "font-family": "Arial",
    fill: "#ff4e27",
  });
  picked.id = "dial-picked";
  // The selected number stays upright while the ring is turned.
  rotor.append(hub);
  wheel.querySelector("svg").append(picked);
  wheel.setAttribute(
    "aria-label",
    "转盘：点击抽取；左右键切换，或拖动圆盘选择材料",
  );

  function refreshClone() {
    clone.replaceChildren(
      ...[...world.children]
        .filter((el) => el.id !== "fig")
        .map((el) => el.cloneNode(true)),
    );
    for (const el of clone.querySelectorAll("[id]")) el.removeAttribute("id");
    for (const el of clone.querySelectorAll("button")) {
      el.tabIndex = -1;
      el.disabled = true;
      el.removeAttribute("aria-label");
    }
    // The same source is revealed in color at exactly the same position.
    clone.querySelector(".headline")?.remove();
  }
  function syncClones() {
    objects.forEach((el) => {
      const other = clone.querySelector(
        `[data-material="${el.dataset.material}"]`,
      );
      if (other) {
        other.style.cssText = el.style.cssText;
        other.classList.toggle("is-selected", el.dataset.material === focus);
      }
    });
  }
  function drawLines() {
    const r = stage.getBoundingClientRect();
    if (!r.width) return;
    const points = objects.map((el) => {
      const b = el.getBoundingClientRect();
      return [
        ((b.left + b.width / 2 - r.left) / r.width) * 1000,
        ((b.top + b.height / 2 - r.top) / r.height) * 600,
      ];
    });
    const active =
      points[objects.findIndex((el) => el.dataset.material === focus)];
    const lens = [lensPosition[0] * 10, lensPosition[1] * 6];
    $("desk-threads").setAttribute(
      "d",
      `M${active[0]},${active[1]}L${lens[0]},${lens[1]}`,
    );
    $("desk-registration").setAttribute("cx", active[0]);
    $("desk-registration").setAttribute("cy", active[1]);
  }
  function followLines() {
    cancelAnimationFrame(lineFrame);
    const until =
      performance.now() +
      (reduced.matches || document.body.classList.contains("paused") ? 0 : 650);
    const tick = () => {
      drawLines();
      if (performance.now() < until) lineFrame = requestAnimationFrame(tick);
    };
    tick();
  }
  function renderPose() {
    for (const el of objects) {
      const [x, y, w, r] = poses[el.dataset.material];
      Object.assign(el.style, {
        left: x + "%",
        top: y + "%",
        width: w + "%",
        transform: `translate(-50%, -50%) rotate(${r}deg)`,
      });
    }
    syncClones();
    followLines();
    stage.dataset.composition = String(composition);
  }
  function inspect(id) {
    focus = id;
    const d = MATERIALS[id];
    $("desk-focus-name").textContent = d.name;
    $("desk-focus-copy").textContent = d.copy;
    $("desk-focus-source").textContent = d.credit + " · 出处 ↗";
    $("desk-focus-source").href = d.href || "#" + d.chapter;
    objects.forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.material === id);
      el.setAttribute("aria-pressed", String(el.dataset.material === id));
    });
    document.querySelectorAll("[data-pick]").forEach((el) => {
      el.setAttribute("aria-pressed", String(el.dataset.pick === id));
    });
    stage.dataset.material = id;
    syncClones();
    drawLines();
  }
  for (const button of document.querySelectorAll("[data-pick]")) {
    button.addEventListener("click", () => inspect(button.dataset.pick));
  }
  function setAngle(value) {
    angle = value;
    rotor.style.transform = `rotate(${angle}deg)`;
    const i = sectorAtAngle(angle, items.length);
    picked.textContent = String(i + 1).padStart(2, "0");
    wheel.dataset.sector = String(i);
    wheel.dataset.angle = String(angle);
    // Keep the sector numbers legible while their actual positions turn with the ring.
    for (const label of rotor.querySelectorAll("[data-sector] text")) {
      label.setAttribute(
        "transform",
        `rotate(${-angle} ${label.getAttribute("x")} ${label.getAttribute("y")})`,
      );
    }

    rotor
      .querySelectorAll("[data-sector]")
      .forEach((el) =>
        el.classList.toggle("is-current", Number(el.dataset.sector) === i),
      );
    stage.style.setProperty(
      "--drive",
      Math.sin((angle / 180) * Math.PI) * 1.8 + "deg",
    );
  }
  function cancelSpin() {
    animationGeneration++;
    cancelAnimationFrame(animationFrame);
    stage.classList.remove("is-turning");
  }
  function spinTo(index, turns = 0) {
    cancelSpin();
    const generation = animationGeneration;
    const from = angle,
      to = rotationForSector(angle, index, items.length, turns);
    const duration = reduced.matches ? 0 : turns ? 1150 : 320,
      start = performance.now();
    stage.classList.add("is-turning");
    wheel.setAttribute("aria-busy", "true");
    return new Promise((resolve) => {
      const tick = (now) => {
        if (generation !== animationGeneration) {
          resolve(false);
          return;
        }
        const p =
          duration &&
          !document.body.classList.contains("paused") &&
          !reduced.matches
            ? Math.min(1, (now - start) / duration)
            : 1;
        setAngle(from + (to - from) * (1 - Math.pow(1 - p, 4)));
        if (p < 1) animationFrame = requestAnimationFrame(tick);
        else {
          stage.classList.remove("is-turning");
          wheel.removeAttribute("aria-busy");
          settledIndex = index;
          onSelect(index);
          resolve(true);
        }
      };
      tick(performance.now());
    });
  }
  function pointerAngle(e) {
    const r = wheel.querySelector("svg").getBoundingClientRect();
    return (
      (Math.atan2(
        e.clientY - r.top - r.height / 2,
        e.clientX - r.left - r.width / 2,
      ) *
        180) /
      Math.PI
    );
  }
  wheel.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    cancelSpin();
    wheelDrag = { id: e.pointerId, last: pointerAngle(e), distance: 0 };
    wheel.setPointerCapture(e.pointerId);
    wheel.classList.add("is-dialing");
  });
  wheel.addEventListener("pointermove", (e) => {
    if (!wheelDrag || wheelDrag.id !== e.pointerId) return;
    const a = pointerAngle(e);
    let delta = a - wheelDrag.last;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    wheelDrag.last = a;
    wheelDrag.distance += Math.abs(delta);
    setAngle(angle + delta);
  });
  function finishWheel(e) {
    if (!wheelDrag || wheelDrag.id !== e.pointerId) return;
    const moved = wheelDrag.distance > 4;
    wheelDrag = null;
    wheel.classList.remove("is-dialing");
    if (moved) {
      suppressClick = true;
      spinTo(sectorAtAngle(angle, items.length));
    }
  }
  wheel.addEventListener("pointerup", finishWheel);
  wheel.addEventListener("pointercancel", () => {
    wheelDrag = null;
    suppressClick = false;
    wheel.classList.remove("is-dialing");
    setAngle(rotationForSector(angle, settledIndex, items.length));
  });
  wheel.onclick = (e) => {
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    onSpin();
  };
  wheel.addEventListener("keydown", (e) => {
    if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
      e.preventDefault();
      const index =
        e.key === "Home"
          ? 0
          : (sectorAtAngle(angle, items.length) +
              (e.key === "ArrowLeft" ? -1 : 1) +
              items.length) %
            items.length;
      spinTo(index);
    }
  });
  for (const el of objects) {
    const id = el.dataset.material;
    el.addEventListener("click", () => inspect(id));
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      inspect(id);
      objectDrag = {
        id,
        pointerId: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        pose: [...poses[id]],
      };
      el.setPointerCapture(e.pointerId);
      stage.classList.add("is-arranging");
    });
    el.addEventListener("pointermove", (e) => {
      if (objectDrag?.id !== id || objectDrag.pointerId !== e.pointerId) return;
      const r = stage.getBoundingClientRect(),
        p = objectDrag.pose;
      poses[id] = boundedPose(
        p[0] + ((e.clientX - objectDrag.x) / r.width) * 100,
        p[1] + ((e.clientY - objectDrag.y) / r.height) * 100,
        p[2],
        p[3],
      );
      renderPose();
      $("desk-state").textContent = "材料已移动；透镜内外位置同步。";
    });
    const end = () => {
      objectDrag = null;
      stage.classList.remove("is-arranging");
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((name) =>
      el.addEventListener(name, end),
    );
    el.addEventListener("keydown", (e) => {
      const d = {
        ArrowLeft: [-3, 0],
        ArrowRight: [3, 0],
        ArrowUp: [0, -3],
        ArrowDown: [0, 3],
      }[e.key];
      if (d) {
        e.preventDefault();
        inspect(id);
        const p = poses[id];
        poses[id] = boundedPose(p[0] + d[0], p[1] + d[1], p[2], p[3]);
        renderPose();
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        inspect(id);
        rotate();
      }
    });
  }
  function rotate() {
    poses[focus][3] += 15;
    renderPose();
    $("desk-state").textContent = "旋转的是同一份材料。";
  }
  $("desk-rotate").onclick = rotate;
  $("desk-recompose").onclick = () => {
    composition = (composition + 1) % 2;
    poses = poseFor(chapter, composition, compact.matches);
    renderPose();
    syncMode();
    $("desk-state").textContent = composition
      ? "并置比较；选择材料后可拖动、旋转。"
      : "单件观察；拖动透镜查看原色。";
  };
  function syncMode() {
    $("desk-recompose").textContent = composition
      ? "返回单件观察"
      : "并置四份材料";
    $("desk-recompose").setAttribute(
      "aria-pressed",
      String(Boolean(composition)),
    );
  }
  compact.addEventListener("change", () => {
    poses = poseFor(chapter, composition, compact.matches);
    renderPose();
  });
  new ResizeObserver(() => followLines()).observe(stage);
  refreshClone();
  renderPose();
  inspect("map");
  setAngle(0);
  return {
    spinTo,
    syncSector(i) {
      settledIndex = i;
      cancelSpin();
      setAngle(rotationForSector(angle, i, items.length));
      wheel.removeAttribute("aria-busy");
    },
    setChapter(index) {
      chapter = index;
      composition = 0;
      poses = poseFor(index, 0, compact.matches);
      stage.dataset.chapter = String(index + 1);
      renderPose();
      syncMode();
      inspect(
        index === 3
          ? "map"
          : index === 4
            ? "frame"
            : index >= 5
              ? "quote"
              : "chair",
      );
    },
    lensAt(x, y) {
      lensPosition = [x, y];
      drawLines();
    },
    reset() {
      composition = 0;
      poses = poseFor(chapter, 0, compact.matches);
      renderPose();
      syncMode();
      $("desk-state").textContent = "透镜内显示原色；材料可拖动。";
    },
    getState() {
      return {
        chapter,
        composition,
        angle,
        sector: sectorAtAngle(angle, items.length),
        poses: structuredClone(poses),
      };
    },
  };
}
