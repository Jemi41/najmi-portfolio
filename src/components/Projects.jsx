import { useState } from 'react';
import { ChevronDown, Github, Play } from 'lucide-react';
import Awards from './Awards';
import CheckoutDemo from './demos/CheckoutDemo';
import AttendanceDemo from './demos/AttendanceDemo';
import KernelDemo from './demos/KernelDemo';
import useInView from '../lib/useInView';
import useMediaQuery from '../lib/useMediaQuery';
import { PROJECTS } from '../data/resume';

const DEMOS = { checkout: CheckoutDemo, teja: AttendanceDemo, songket: KernelDemo };

function Videos({ ids, title }) {
  const [playing, setPlaying] = useState(null);
  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2">
        {ids.map((id, i) => (
          <button key={id} type="button" className="choice inline-flex items-center gap-2" aria-pressed={playing === id} onClick={() => setPlaying(id)}>
            <Play size={14} aria-hidden="true" /> Watch video {i + 1}
          </button>
        ))}
      </div>
      {playing && (
        <iframe
          key={playing}
          src={`https://www.youtube-nocookie.com/embed/${playing}?autoplay=1`}
          title={`${title} demo video`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="mt-4 aspect-video w-full rounded-lg bg-ink"
        />
      )}
    </div>
  );
}

// How the project works, in order. The gold thread runs through each step as it comes into view.
function Steps({ steps }) {
  const [ref, seen] = useInView(0.3);
  return (
    <ol ref={ref} className={`mb-5 rounded-2xl bg-cloth p-5 text-white transition-colors duration-700 sm:p-7 ${seen ? 'is-seen' : ''}`}>
      {steps.map((step, i) => (
        <li key={step.title} className="relative grid grid-cols-[2.25rem_1fr] gap-4 pb-5 last:pb-0">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="thread-down absolute bottom-0 left-[1.0625rem] top-9 w-0.5 bg-gold"
              style={{ transitionDelay: `${i * 260}ms` }}
            />
          )}
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-gold font-bold text-ink">
            {i + 1}
          </span>
          <p className="pt-1 leading-relaxed">
            <strong className="block text-lg leading-snug text-gold">{step.title}</strong>
            {step.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}

// What was built and with what.
function Facts({ project }) {
  return (
    <>
      {project.points.length > 0 && (
        <ul className="mt-4 grid gap-2.5 leading-relaxed text-muted">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {project.lists?.map((list) => (
        <div key={list.title} className="mt-6">
          <h4 className="font-bold">{list.title}</h4>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
            {list.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-5 font-medium">{project.stack.join(', ')}</p>
    </>
  );
}

function Shots({ shots }) {
  const single = shots.length === 1;
  return (
    <div className="mt-5 grid grid-cols-2 gap-4">
      {shots.map((shot) => (
        <figure key={shot.src} className={single ? 'col-span-2' : ''}>
          <a href={shot.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-cloth/15">
            <img src={shot.src} alt={shot.alt} loading="lazy" className={`w-full object-cover object-top ${single ? 'aspect-[16/9]' : 'aspect-[4/3]'}`} />
          </a>
          <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// Wide screens show everything side by side. Smaller ones start with the
// summary and the demo, and keep the rest behind "Show details".
function Project({ project }) {
  const wide = useMediaQuery('(min-width: 1024px)');
  const [open, setOpen] = useState(false);
  const Demo = DEMOS[project.id];
  return (
    <article id={project.id} className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-14">
      <div className="min-w-0 lg:sticky lg:top-24">
        <h3 className="wide text-balance text-2xl font-bold leading-tight sm:text-3xl">{project.title}</h3>
        <p className="mt-2 text-muted">{project.role}</p>
        {project.awards && <Awards awards={project.awards} event={project.awardedAt} />}
        <p className="mt-5 text-lg leading-relaxed">{project.summary}</p>
        {wide && <Facts project={project} />}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="link mt-5 inline-flex items-center gap-2">
            <Github size={18} aria-hidden="true" /> Code on GitHub
          </a>
        )}
        {project.videos && <Videos ids={project.videos} title={project.title} />}
      </div>

      <div className="min-w-0">
        {wide && project.steps && <Steps steps={project.steps} />}
        <Demo />
        {wide ? (
          <Shots shots={project.shots} />
        ) : (
          <>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-cloth/30 py-3 font-semibold text-cloth transition-colors hover:border-cloth"
            >
              {open ? 'Hide details' : 'Show details'}
              <span className="sr-only"> of {project.title}</span>
              <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
              <div className="menu-in">
                <Facts project={project} />
                {project.steps && <div className="mt-6"><Steps steps={project.steps} /></div>}
                <Shots shots={project.shots} />
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="shell py-20 sm:py-28">
      <h2 className="section-title">Projects you can try</h2>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Each project has a small working model of the idea behind it. They run in your browser, separate from the real
        systems.
      </p>

      {PROJECTS.map((project) => (
        <Project key={project.id} project={project} />
      ))}
    </section>
  );
}
