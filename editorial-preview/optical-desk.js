import { sectorAtAngle, rotationForSector } from "./optical-model.js";

/** The dial selects published Sparks; the original text lens has its own coordinates. */
export function createSparkDial({ items, onSelect, onSpin }) {
  const wheel = document.getElementById("spin-wheel"),
    rotor = document.getElementById("wheel-rotor");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let angle = 0,
    settledIndex = 0,
    wheelDrag = null,
    suppressClick = false,
    animationFrame = 0,
    animationGeneration = 0;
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
  }
  function cancelSpin() {
    animationGeneration++;
    cancelAnimationFrame(animationFrame);
    wheel.classList.remove("is-turning");
  }
  function spinTo(index, turns = 0) {
    cancelSpin();
    const generation = animationGeneration;
    const from = angle,
      to = rotationForSector(angle, index, items.length, turns);
    const duration = reduced.matches ? 0 : turns ? 1150 : 320,
      start = performance.now();
    wheel.classList.add("is-turning");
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
          wheel.classList.remove("is-turning");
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

  setAngle(0);
  return {
    spinTo,
    syncSector(i) {
      settledIndex = i;
      cancelSpin();
      setAngle(rotationForSector(angle, i, items.length));
      wheel.removeAttribute("aria-busy");
    },
  };
}
