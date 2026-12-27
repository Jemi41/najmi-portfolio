import { useState } from 'react';
import { Award, Github, Play } from 'lucide-react';
import CheckoutDemo from './demos/CheckoutDemo';
import AttendanceDemo from './demos/AttendanceDemo';
import KernelDemo from './demos/KernelDemo';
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

export default function Projects() {
  return (
    <section id="projects" className="shell py-20 sm:py-28">
      <h2 className="section-title">Projects you can try</h2>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Each project has a small working model of the idea behind it. They run in your browser, separate from the real
        systems.
      </p>

      {PROJECTS.map((project) => {
        const Demo = DEMOS[project.id];
        return (
          <article
            key={project.id}
            id={project.id}
            className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-14"
          >
            <div className="min-w-0 lg:sticky lg:top-24">
              <h3 className="wide text-balance text-2xl font-bold leading-tight sm:text-3xl">{project.title}</h3>
              <p className="mt-2 text-muted">{project.role}</p>
              {project.award && (
                <p className="mt-4 flex gap-2.5 font-semibold text-cloth">
                  <Award size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {project.award}
                </p>
              )}
              <p className="mt-5 text-lg leading-relaxed">{project.summary}</p>
              <ul className="mt-4 grid gap-2.5 leading-relaxed text-muted">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-5 font-medium">{project.stack.join(', ')}</p>
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer" className="link mt-5 inline-flex items-center gap-2">
                  <Github size={18} aria-hidden="true" /> Code on GitHub
                </a>
              )}
              {project.videos && <Videos ids={project.videos} title={project.title} />}
            </div>

            <div className="min-w-0">
              <Demo />
              <div className="mt-5 grid grid-cols-2 gap-4">
                {project.shots.map((shot) => (
                  <figure key={shot.src} className={project.shots.length === 1 ? 'col-span-2' : ''}>
                    <a href={shot.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-cloth/15">
                      <img src={shot.src} alt={shot.alt} loading="lazy" className={`w-full object-cover object-top ${project.shots.length === 1 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`} />
                    </a>
                    <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
