"use client";

import { useEffect, useRef } from "react";

interface Slot {
  frac: number;
  width: number;
  length: number;
  tip: number;
}

interface Shape {
  length: number;
  width: number;
  tip: number;
  bulb: number;
  pinch: number;
}

interface Lobe extends Slot {
  phase: "rest" | "grow" | "fall";
  t: number;
  rest: number;
  grow: number;
  x: number;
  snap: Shape;
  dropY: number;
  dropV: number;
  dropR: number;
}

const HEIGHT = 76;
const GRAVITY = 1400;
const RECOIL_TIME = 1.3;
const FADE_ZONE = 20;
const PINCH_START = 0.72;

const slots: Slot[] = [
  { frac: 0.13, width: 8, length: 24, tip: 2.4 },
  { frac: 0.32, width: 15, length: 40, tip: 3.8 },
  { frac: 0.54, width: 9, length: 28, tip: 2.6 },
  { frac: 0.76, width: 16, length: 44, tip: 4.2 },
  { frac: 0.93, width: 8.5, length: 26, tip: 2.4 }
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);
const rand = (min: number, max: number) => min + Math.random() * (max - min);

const makeLobe = (slot: Slot, first: boolean): Lobe => ({
  ...slot,
  phase: "rest",
  t: 0,
  rest: first ? rand(0, 3.5) : rand(0.4, 1.6),
  grow: rand(4.8, 6.6),
  x: 0,
  snap: { length: 0, width: 0, tip: 0, bulb: 0, pinch: 0 },
  dropY: 0,
  dropV: 0,
  dropR: 0
});

// The settled bump a lobe relaxes into and regrows from.
const restShape = (lobe: Lobe): Shape => ({
  length: Math.max(lobe.length * 0.14, 3),
  width: lobe.width * 0.55,
  tip: lobe.tip * 1.5,
  bulb: 0,
  pinch: 0
});

const growShape = (lobe: Lobe, p: number): Shape => {
  const rest = restShape(lobe);
  const bulbGrowth = smooth(clamp01((p - 0.25) / 0.75));
  // Slow sag first, then weight pulls the tip down faster.
  const sag = 0.55 * smooth(p) + 0.45 * p * p * p;
  const tip = lerp(rest.tip, lobe.tip, smooth(p));
  return {
    length: lerp(rest.length, lobe.length, sag),
    width: lerp(rest.width, lobe.width, smooth(p)),
    tip,
    bulb: tip * (0.9 * bulbGrowth * 1.6),
    pinch: smooth(clamp01((p - PINCH_START) / (1 - PINCH_START)))
  };
};

// Half-width of the lobe at depth y: wide at the bar, tapering to the tip.
const halfWidth = (y: number, s: Shape) => {
  const t = clamp01(y / s.length);
  const base = s.tip + (s.width - s.tip) * Math.pow(1 - t, 1.5);
  if (s.pinch <= 0 || s.bulb <= 0) return base;
  const neckY = s.length - s.bulb * 2.3;
  const d = (y - neckY) / (s.bulb * 0.9);
  return base * (1 - s.pinch * Math.exp(-d * d));
};

const traceLobe = (ctx: CanvasRenderingContext2D, x: number, s: Shape, endY: number, withBulb: boolean) => {
  const widthAt = (y: number) => halfWidth(y, s);
  const baseWidth = widthAt(0);
  const fillet = Math.min(baseWidth * 0.55, 8);

  // Concave fillets blend the lobe into the bar so there is no hard shoulder.
  for (const side of [-1, 1]) {
    ctx.moveTo(x + side * (baseWidth + fillet), 0);
    ctx.quadraticCurveTo(x + side * baseWidth, 0, x + side * baseWidth, fillet);
    ctx.lineTo(x + side * baseWidth, 0);
    ctx.closePath();
  }

  // A dense chain of circles unions into one smooth, organic silhouette.
  for (let y = -4; y <= endY; y += 0.75) {
    const w = widthAt(Math.max(y, 0));
    if (w < 0.25) continue;
    ctx.moveTo(x + w, y);
    ctx.arc(x, y, w, 0, Math.PI * 2);
  }
  if (withBulb && s.bulb > 0) {
    ctx.moveTo(x + s.bulb, s.length);
    ctx.arc(x, s.length, s.bulb, 0, Math.PI * 2);
  }
};

const InkDrips = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const ctx: CanvasRenderingContext2D = context;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lobes = slots.map(slot => makeLobe(slot, true));
    let width = 0;
    let frame = 0;
    let last = 0;

    const place = () => {
      lobes.forEach(lobe => {
        lobe.x = lobe.frac * width;
      });
    };

    const paint = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT * 0.6);
      gradient.addColorStop(0, "#7e22ce");
      gradient.addColorStop(1, "#a855f7");
      ctx.fillStyle = gradient;
      ctx.shadowColor = "rgba(147, 51, 234, 0.55)";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const shine = (x: number, y: number, radius: number, alpha = 1) => {
      if (radius < 3) return;
      ctx.beginPath();
      ctx.ellipse(x + radius * 0.38, y + radius * 0.05, radius * 0.13, radius * 0.38, 0.25, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(243, 232, 255, ${0.36 * alpha})`;
      ctx.fill();
    };

    const update = (lobe: Lobe, dt: number) => {
      lobe.t += dt;
      if (lobe.phase === "rest" && lobe.t >= lobe.rest) {
        lobe.phase = "grow";
        lobe.t = 0;
      } else if (lobe.phase === "grow" && lobe.t >= lobe.grow) {
        const s = growShape(lobe, 1);
        lobe.snap = s;
        lobe.dropY = s.length;
        lobe.dropR = s.bulb;
        lobe.dropV = 50;
        lobe.phase = "fall";
        lobe.t = 0;
      } else if (lobe.phase === "fall") {
        lobe.dropV += GRAVITY * dt;
        lobe.dropY += lobe.dropV * dt;
        if (lobe.dropY - lobe.dropR > HEIGHT && lobe.t > RECOIL_TIME) {
          Object.assign(lobe, makeLobe(lobe, false), { x: lobe.x });
        }
      }
    };

    const drawLobe = (lobe: Lobe) => {
      const { x } = lobe;

      if (lobe.phase === "rest" || lobe.phase === "grow") {
        const p = lobe.phase === "rest" ? 0 : clamp01(lobe.t / lobe.grow);
        const s = growShape(lobe, p);
        ctx.beginPath();
        traceLobe(ctx, x, s, s.length, true);
        paint();
        shine(x, s.length, s.bulb || s.tip);
        return;
      }

      const q = clamp01(lobe.t / RECOIL_TIME);
      // Damped spring: recoils past the rest bump a little, then settles.
      const e = 1 - Math.exp(-5.5 * q) * Math.cos(8 * q);
      const rest = restShape(lobe);
      const snap = lobe.snap;
      const s: Shape = {
        length: lerp(snap.length, rest.length, e),
        width: lerp(snap.width, rest.width, e),
        tip: lerp(snap.tip, rest.tip, e),
        bulb: snap.bulb * (1 - smooth(q)),
        pinch: 1 - smooth(clamp01(lobe.t / 0.45))
      };
      // Stop at the pinched neck so the stump starts where the drop let go.
      const endY = Math.max(s.length - s.bulb * 2.3, 2);
      ctx.beginPath();
      traceLobe(ctx, x, s, endY, false);
      paint();

      const fade = clamp01((HEIGHT - lobe.dropY) / FADE_ZONE);
      if (fade <= 0) return;
      const stretch = clamp01(lobe.dropV / 1000);
      ctx.globalAlpha = fade;
      ctx.beginPath();
      ctx.ellipse(x, lobe.dropY, lobe.dropR * (1 - 0.14 * stretch), lobe.dropR * (1 + 0.32 * stretch), 0, 0, Math.PI * 2);
      paint();
      shine(x, lobe.dropY, lobe.dropR, fade);
      ctx.globalAlpha = 1;
    };

    function render() {
      ctx.clearRect(0, 0, width, HEIGHT);
      lobes.forEach(drawLobe);
    }

    const tick = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      lobes.forEach(lobe => update(lobe, dt));
      render();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(HEIGHT * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      place();
      if (reduceMotion.matches) render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    if (reduceMotion.matches) {
      // Static, partly formed lobes for reduced-motion users.
      lobes.forEach(lobe => {
        lobe.phase = "grow";
        lobe.t = lobe.grow * 0.4;
      });
      render();
    } else {
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="nav-ink__canvas" aria-hidden="true" />;
};

export default InkDrips;
