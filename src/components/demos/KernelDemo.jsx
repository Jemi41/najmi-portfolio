import { useEffect, useMemo, useRef, useState } from 'react';
import MotifIcon from '../MotifIcon';
import useInView from '../../lib/useInView';
import { MOTIFS, SIZE, getMotif, reducedMotion } from '../../lib/songket';

const FILTERS = [
  { id: 'vertical', name: 'Vertical edges', k: [-1, 0, 1, -2, 0, 2, -1, 0, 1] },
  { id: 'horizontal', name: 'Horizontal edges', k: [-1, -2, -1, 0, 0, 0, 1, 2, 1] },
  { id: 'outline', name: 'Outlines', k: [-1, -1, -1, -1, 8, -1, -1, -1, -1] },
];
const N = SIZE + 2; // the motif with a one-cell margin
const PX = 12;
const CELLS_PER_FRAME = 5;

export default function KernelDemo() {
  const [ref, seen] = useInView(0.5);
  const [motifId, setMotifId] = useState('bunga-pecah-lapan');
  const [filterId, setFilterId] = useState('vertical');
  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const state = useRef({ at: 0, shown: 0 });
  const motif = getMotif(motifId);
  const filter = FILTERS.find((f) => f.id === filterId);

  // A real 3x3 convolution over the motif, scaled to 0..1 for display.
  const { input, output } = useMemo(() => {
    const cell = (x, y) => (x > 0 && y > 0 && x < N - 1 && y < N - 1 && motif.single(x - 1, y - 1) ? 1 : 0);
    const grid = [];
    const map = [];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        grid.push(cell(x, y));
        let sum = 0;
        filter.k.forEach((weight, i) => {
          sum += weight * cell(x + (i % 3) - 1, y + Math.floor(i / 3) - 1);
        });
        map.push(Math.abs(sum));
      }
    }
    const max = Math.max(...map);
    return { input: grid, output: map.map((v) => v / max) };
  }, [motif, filter]);

  const draw = () => {
    const { at, shown } = state.current;
    [
      [inputRef.current, input, N * N],
      [outputRef.current, output, shown],
    ].forEach(([canvas, values, limit]) => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, N * PX, N * PX);
      for (let i = 0; i < limit; i++) {
        if (!values[i]) continue;
        ctx.fillStyle = `rgba(230,184,79,${values[i]})`;
        ctx.fillRect((i % N) * PX, Math.floor(i / N) * PX, PX - 1, PX - 1);
      }
    });
    const x = (at % N) * PX;
    const y = Math.floor(at / N) * PX;
    const a = inputRef.current.getContext('2d');
    const b = outputRef.current.getContext('2d');
    a.strokeStyle = b.strokeStyle = '#fff';
    a.lineWidth = b.lineWidth = 3;
    a.strokeRect(x - PX, y - PX, PX * 3, PX * 3);
    b.strokeRect(x, y, PX, PX);
  };

  // Slide the filter across the whole motif, once per choice.
  useEffect(() => {
    let frame;
    const last = N * N - 1;
    state.current = reducedMotion() ? { at: last, shown: N * N } : { at: 0, shown: 0 };
    const tick = () => {
      const s = state.current;
      if (s.shown < N * N) {
        s.shown = Math.min(N * N, s.shown + CELLS_PER_FRAME);
        s.at = s.shown - 1;
        frame = requestAnimationFrame(tick);
      }
      draw();
    };
    if (seen) tick();
    else draw();
    return () => cancelAnimationFrame(frame);
  }, [seen, input, output]);

  const move = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.min(N - 1, Math.max(0, Math.floor(((event.clientX - box.left) / box.width) * N)));
    const y = Math.min(N - 1, Math.max(0, Math.floor(((event.clientY - box.top) / box.height) * N)));
    state.current = { at: y * N + x, shown: N * N };
    draw();
  };

  return (
    <div ref={ref} className="demo">
      <p className="text-balance font-semibold">See a motif the way a CNN’s first layer does</p>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {MOTIFS.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === motifId}
            onClick={() => setMotifId(m.id)}
            className="rounded-lg border border-cloth/30 bg-silk px-1 py-2 text-xs font-medium leading-tight text-cloth transition-colors hover:border-cloth aria-pressed:bg-cloth aria-pressed:text-gold"
          >
            <MotifIcon motif={m} className="mx-auto mb-1.5 h-9 w-9" />
            {m.name}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className="choice" aria-pressed={f.id === filterId} onClick={() => setFilterId(f.id)}>
            {f.name}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
        <figure>
          <canvas ref={inputRef} width={N * PX} height={N * PX} onPointerMove={move} onPointerDown={move} className="w-full cursor-crosshair rounded-lg bg-deep" role="img" aria-label={`${motif.name} motif as pixels`} />
          <figcaption className="mt-2 text-sm text-muted">{motif.name}. Touch or point at it to steer the filter.</figcaption>
        </figure>
        <figure>
          <canvas ref={outputRef} width={N * PX} height={N * PX} className="w-full rounded-lg bg-deep" role="img" aria-label={`${filter.name} found in the motif`} />
          <figcaption className="mt-2 text-sm text-muted">What the filter finds. Brighter means a stronger edge.</figcaption>
        </figure>
      </div>
      <p className="mt-4 text-[0.95rem] leading-relaxed">
        The white square is a 3 by 3 filter. It multiplies the nine pixels under it by nine weights and adds them up. The
        weights here are fixed; a CNN learns its own from
        examples, then combines what many filters find to predict the motif’s class.
      </p>
    </div>
  );
}
