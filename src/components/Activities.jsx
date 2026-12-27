import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ACTIVITIES, MORE_ACTIVITIES } from '../data/resume';

export default function Activities() {
  const strip = useRef(null);
  const slide = (direction) =>
    strip.current.scrollBy({ left: direction * strip.current.clientWidth * 0.7, behavior: 'smooth' });

  const arrow =
    'rounded-full border border-cloth/30 p-3 text-cloth transition-colors hover:border-cloth hover:bg-cloth hover:text-white';

  return (
    <section id="activities" className="py-20 sm:py-28">
      <div className="shell flex items-end justify-between gap-6">
        <h2 className="section-title">Basketball and exchange</h2>
        <div className="hidden gap-2 sm:flex">
          <button type="button" aria-label="Previous photos" className={arrow} onClick={() => slide(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" aria-label="More photos" className={arrow} onClick={() => slide(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <ul
        ref={strip}
        tabIndex={0}
        aria-label="Activity photos"
        className="mt-10 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-5 sm:gap-6 sm:scroll-px-8 sm:px-8 xl:scroll-px-[calc((100vw-80rem)/2+2rem)] xl:px-[calc((100vw-80rem)/2+2rem)]"
      >
        {ACTIVITIES.map((item) => (
          <li key={item.src} className="shrink-0 snap-start">
            <figure className="w-min">
              <img src={item.src} alt={item.alt} loading="lazy" className={`h-64 w-auto max-w-none rounded-lg object-cover sm:h-96 ${item.ratio}`} />
              <figcaption className="mt-3">
                <span className="block font-bold">{item.title}</span>
                <span className="text-muted">{item.detail}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <ul className="shell mt-6 grid gap-2">
        {MORE_ACTIVITIES.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
