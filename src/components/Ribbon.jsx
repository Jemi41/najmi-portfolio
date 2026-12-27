import { useEffect, useRef } from 'react';
import MotifIcon from './MotifIcon';
import { SIZE, getMotif, reducedMotion } from '../lib/songket';

const CELL = 2;
const TILE = (SIZE + 5) * CELL;

// A songket border between two sections. It is woven from left to right as the
// page scrolls, and stays woven once it is done.
export default function Ribbon({ motif }) {
  const ref = useRef(null);

  useEffect(() => {
    const ribbon = ref.current;
    if (reducedMotion()) {
      ribbon.style.setProperty('--woven', 1);
      return undefined;
    }
    let woven = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      // 0 as the ribbon enters at the bottom, 1 once it is halfway up the screen.
      const progress = (window.innerHeight - ribbon.getBoundingClientRect().top) / (window.innerHeight * 0.5);
      woven = Math.max(woven, Math.min(1, progress));
      ribbon.style.setProperty('--woven', woven);
      if (woven === 1) window.removeEventListener('scroll', queue);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', queue, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="ribbon relative mt-16 h-16 overflow-hidden sm:mt-24">
      <div className="ribbon-cloth absolute inset-0 bg-cloth text-gold transition-colors duration-700">
        <svg className="h-full w-full">
          <defs>
            <pattern id={`ribbon-${motif}`} width={TILE} height="64" patternUnits="userSpaceOnUse">
              <MotifIcon motif={getMotif(motif)} x="5" y="11" width={SIZE * CELL} height={SIZE * CELL} />
            </pattern>
          </defs>
          <rect width="100%" height="64" fill={`url(#ribbon-${motif})`} />
          <path d="M0 4h9999M0 60h9999" stroke="currentColor" strokeWidth="2" strokeDasharray="5 1" />
        </svg>
      </div>
      <span className="ribbon-shuttle absolute inset-y-0 w-24" />
    </div>
  );
}
