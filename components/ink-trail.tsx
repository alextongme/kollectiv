"use client";

import { useEffect, useRef } from "react";

// A trail of halftone dots behind the cursor, in the section's ink. The dots
// sit on a fixed grid and only change size, the way a halftone screen prints a
// fade, and a second plate in paper white lands slightly off register under
// them. Fills its nearest positioned ancestor, behind the text and above the
// background video. Mouse only, and nothing at all for anyone who asks for
// less motion. The frame loop runs only while there is ink on the canvas.
// After React Bits' Pixel Trail (reactbits.dev/animations/pixel-trail).

const CELL = 14; // grid pitch, in CSS pixels
const REACH = 2.6; // how many cells around the cursor take ink
const LIFE = 900; // ms for a full dot to shrink to nothing
const SLIP = 3; // how far off register the second plate lands, in CSS pixels

export function InkTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");

    const styles = getComputedStyle(canvas);
    const ink = styles.getPropertyValue("--tone").trim() || styles.getPropertyValue("--color-accent").trim() || "#ff3ea5";
    const paper = styles.getPropertyValue("--color-paper").trim() || "#edeae3";

    // Cell index -> how much ink is left on it, 0 to 1.
    const cells = new Map<number, number>();
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let lastTime = 0;
    let last: { x: number; y: number } | null = null;

    const fit = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      cells.clear();
    };

    const plate = (color: string, alpha: number, dx: number, dy: number) => {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (const [index, level] of cells) {
        const x = (index % cols) * CELL + CELL / 2 + dx;
        const y = Math.floor(index / cols) * CELL + CELL / 2 + dy;
        // Area, not radius, follows the ink level, as on a printed screen.
        const r = (CELL / 2) * 0.92 * Math.sqrt(level);
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const draw = (now: number) => {
      const fade = (now - lastTime) / LIFE;
      lastTime = now;
      for (const [index, level] of cells) {
        if (level - fade <= 0.02) cells.delete(index);
        else cells.set(index, level - fade);
      }
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, cols * CELL, rows * CELL);
      plate(paper, 0.28, SLIP, SLIP);
      plate(ink, 0.9, 0, 0);
      frame = cells.size > 0 ? requestAnimationFrame(draw) : 0;
    };

    const stamp = (x: number, y: number) => {
      const cx = x / CELL - 0.5;
      const cy = y / CELL - 0.5;
      for (let row = Math.floor(cy - REACH); row <= Math.ceil(cy + REACH); row++) {
        if (row < 0 || row >= rows) continue;
        for (let col = Math.floor(cx - REACH); col <= Math.ceil(cx + REACH); col++) {
          if (col < 0 || col >= cols) continue;
          const level = 1 - Math.hypot(col - cx, row - cy) / REACH;
          if (level <= 0) continue;
          const index = row * cols + col;
          if (level > (cells.get(index) ?? 0)) cells.set(index, level);
        }
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || calm.matches || !mouse.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        last = null;
        return;
      }
      // Fill in between two mouse events, so a fast sweep leaves no gaps.
      const from = last ?? { x, y };
      const steps = Math.min(40, Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (CELL / 2))));
      for (let i = 1; i <= steps; i++) {
        stamp(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps);
      }
      last = { x, y };
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      resize.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] h-full w-full" />;
}
