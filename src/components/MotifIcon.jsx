// A single motif drawn as SVG, for buttons.
export default function MotifIcon({ motif, className = '' }) {
  const cells = [];
  for (let y = 0; y < motif.size; y++) {
    for (let x = 0; x < motif.size; x++) {
      if (motif.single(x, y)) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  return (
    <svg viewBox={`0 0 ${motif.size} ${motif.size}`} className={className} aria-hidden="true">
      <path d={cells.join('')} fill="currentColor" />
    </svg>
  );
}
