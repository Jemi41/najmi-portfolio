import MotifIcon from './MotifIcon';
import useInView from '../lib/useInView';
import { getMotif } from '../lib/songket';

const PATCH = getMotif('bunga-pecah-lapan');

// Woven award badges. The thread catches the light once, when they come into view.
export default function Awards({ awards, event }) {
  const [ref, seen] = useInView(0.8);
  return (
    <div ref={ref} className={`mt-5 ${seen ? 'is-seen' : ''}`}>
      <ul className="flex flex-wrap gap-2.5">
        {awards.map(({ title, metal }, i) => (
          <li
            key={title}
            className={`shine relative flex items-center gap-3 overflow-hidden rounded-lg pr-4 font-bold text-ink ${metal === 'bronze' ? 'bg-bronze' : 'bg-gold'}`}
            style={{ '--shine-delay': `${200 + i * 250}ms` }}
          >
            <span className="bg-cloth p-2 transition-colors duration-700">
              <MotifIcon motif={PATCH} className={`h-8 w-8 ${metal === 'bronze' ? 'text-bronze' : 'text-gold'}`} />
            </span>
            {title}
          </li>
        ))}
      </ul>
      <p className="mt-2.5 font-medium text-cloth">{event}</p>
    </div>
  );
}
