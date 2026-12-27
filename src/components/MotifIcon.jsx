import { SIZE } from '../lib/songket';

// A single motif drawn as SVG, for buttons.
export default function MotifIcon({ motif, className = '', ...rest }) {
  const cells = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (motif.single(x, y)) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={className} aria-hidden="true" {...rest}>
      <path d={cells.join('')} fill="currentColor" />
    </svg>
  );
}
