import { useEffect, useRef } from 'react';
import { border, getMotif, reducedMotion, scattered } from '../lib/songket';

const CELL = 6;
const GOLD = [230, 184, 79];
const SHINE = 170; // radius of the light that follows the pointer
const WEAVE_MS = 1900;

/**
 * A songket cloth on a canvas. It weaves itself row by row, and the gold
 * thread catches the light around the pointer.
 *
 * panel: how much of the right side carries the dense motif (0 to 1).
 */
export default function Cloth({ motif, panel = 1, edge = true, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const finished = document.createElement('canvas');
    const { dense } = getMotif(motif);
    const still = reducedMotion();
    let width, height, cols, rows, dpr, panelStart, visible = true;
    let startedAt = null;
    let frame = 0;
    let light = null;

    // Strength of the gold at a cell, or 0 where only the cloth shows.
    const strength = (x, y) => {
      const borderRows = edge ? 19 : 0;
      const fromBottom = rows - y;
      if (edge && fromBottom <= borderRows) {
        return border(x, borderRows - fromBottom, borderRows - 1) ? 0.95 : 0;
      }
      if (edge && fromBottom <= borderRows + 3) return fromBottom === borderRows + 2 ? 0.8 : 0;
      if (x >= panelStart) {
        const fromPanel = x - panelStart;
        if (panelStart > 0 && fromPanel < 5) return fromPanel === 0 || fromPanel === 3 ? 0.8 : 0;
        return dense(x - panelStart, y) ? 0.8 : 0;
      }
      return scattered(x, y) ? 0.14 : 0;
    };

    const thread = (target, x, y, alpha, lift = 0) => {
      const [r, g, b] = GOLD.map((c) => Math.round(c + (255 - c) * lift));
      target.fillStyle = `rgba(${r},${g},${b},${alpha})`;
      target.fillRect(x * CELL, y * CELL + 1, CELL - 0.6, CELL - 2);
    };

    const paint = (now) => {
      frame = 0;
      startedAt ??= now;
      const t = still ? 1 : Math.min(1, (now - startedAt) / WEAVE_MS);
      const eased = 1 - (1 - t) ** 2;
      const wovenRows = eased * rows;
      const top = height - wovenRows * CELL;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, top, width, height - top);
      ctx.clip();
      ctx.drawImage(finished, 0, 0, width, height);
      ctx.restore();

      if (t < 1) {
        // The shuttle runs back and forth along the row being woven.
        const phase = (now - startedAt) / 230;
        const across = Math.abs((phase % 2) - 1) * width;
        const glow = ctx.createLinearGradient(across - 160, 0, across + 160, 0);
        glow.addColorStop(0, 'rgba(255,232,170,0)');
        glow.addColorStop(0.5, 'rgba(255,240,200,0.95)');
        glow.addColorStop(1, 'rgba(255,232,170,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(across - 160, top - 1, 320, 3);
      }

      if (light) {
        const reach = Math.ceil(SHINE / CELL);
        const lx = Math.round(light.x / CELL);
        const ly = Math.round(light.y / CELL);
        for (let y = Math.max(0, ly - reach); y < Math.min(rows, ly + reach); y++) {
          if (y * CELL < top) continue;
          for (let x = Math.max(0, lx - reach); x < Math.min(cols, lx + reach); x++) {
            const near = 1 - Math.hypot(x * CELL - light.x, y * CELL - light.y) / SHINE;
            if (near > 0 && strength(x, y)) thread(ctx, x, y, near, near * 0.75);
          }
        }
      }
      if (t < 1 && visible) queue();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const layout = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      panelStart = Math.round(cols * (1 - panel));
      for (const c of [canvas, finished]) {
        c.width = width * dpr;
        c.height = height * dpr;
      }
      const f = finished.getContext('2d');
      f.scale(dpr, dpr);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const alpha = strength(x, y);
          if (alpha) thread(f, x, y, alpha);
        }
      }
      queue();
    };

    const host = canvas.parentElement;
    const move = (event) => {
      const box = canvas.getBoundingClientRect();
      light = { x: event.clientX - box.left, y: event.clientY - box.top };
      queue();
    };
    const leave = () => {
      light = null;
      queue();
    };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    const resize = new ResizeObserver(layout);
    resize.observe(canvas);
    // Hold the weaving until the cloth is on screen.
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
    });
    watch.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, [motif, panel, edge]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
