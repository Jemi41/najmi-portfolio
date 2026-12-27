import useInView from '../lib/useInView';
import { EXPERIENCE, TIMELINE } from '../data/resume';

const FIRST_YEAR = 2020;
const now = new Date();
const LAST_YEAR = Math.max(2027, now.getFullYear());
const SPAN = (LAST_YEAR - FIRST_YEAR + 1) * 12;
const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
const COLOURS = {
  study: 'bg-gold',
  intern: 'bg-white',
  part: 'bg-gold/60',
};

const monthIndex = ([year, month]) => (year - FIRST_YEAR) * 12 + month - 1;
const percent = (months) => `${(months / SPAN) * 100}%`;

function Timeline({ onPick }) {
  const [ref, seen] = useInView(0.2);
  return (
    <div className="bg-cloth text-white transition-colors duration-700">
      <div ref={ref} className={`shell py-16 sm:py-20 ${seen ? 'is-seen' : ''}`}>
        <h2 className="section-title !text-white">Experience</h2>
        <p className="mt-4 max-w-2xl text-pretty text-lg">
          I’ve worked part-time throughout my degree. Select a thread to read about it.
        </p>
        <div className="relative mt-8">
          <div aria-hidden="true" className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${YEARS.length}, 1fr)` }}>
            {YEARS.map((year) => (
              <span key={year} className="border-l border-white/20 pl-1.5 text-xs text-white/80 sm:text-sm">
                <span className="sm:hidden">’{String(year).slice(2)}</span>
                <span className="hidden sm:inline">{year}</span>
              </span>
            ))}
          </div>
          <ul className="relative grid gap-3 pb-2 pt-9">
            {TIMELINE.map((item, i) => {
              const start = monthIndex(item.start);
              const end = monthIndex(item.end ?? [now.getFullYear(), now.getMonth() + 1]) + 1;
              const late = start > SPAN / 2;
              return (
                <li key={item.id}>
                  <button type="button" onClick={() => onPick(item.id)} className="group block w-full py-1 text-left">
                    <span
                      className={`block w-fit whitespace-nowrap font-medium group-hover:text-gold ${late ? '-translate-x-full' : ''}`}
                      style={{ marginLeft: percent(late ? end : start) }}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`thread mt-1 block h-3 rounded-sm group-hover:brightness-125 ${COLOURS[item.kind]}`}
                      style={{ marginLeft: percent(start), width: percent(end - start), transitionDelay: `${i * 120}ms` }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {[['study', 'Study'], ['intern', 'Internship'], ['part', 'Part-time work']].map(([kind, label]) => (
            <li key={kind} className="flex items-center gap-2">
              <span className={`h-3 w-6 rounded-sm ${COLOURS[kind]}`} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  // Jobs are listed below and studies in the Education section; both use entry- ids.
  const pick = (id) => {
    const entry = document.getElementById(`entry-${id}`);
    entry.scrollIntoView({ block: 'center' });
    entry.classList.remove('flash');
    requestAnimationFrame(() => entry.classList.add('flash'));
  };

  return (
    <section id="experience">
      <Timeline onPick={pick} />
      <div className="shell pt-14 sm:pt-20">
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
          {EXPERIENCE.map((job) => (
            <article key={job.id} id={`entry-${job.id}`} className="-m-4 rounded-2xl p-4">
              <h3 className="text-xl font-bold leading-snug">{job.role}</h3>
              <p className="mt-1 font-medium text-cloth">{job.place}</p>
              <p className="text-muted">{job.period}</p>
              <ul className="mt-4 grid gap-2.5 leading-relaxed">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
