import { Download, Github, Linkedin } from 'lucide-react';
import Cloth from './Cloth';
import MotifIcon from './MotifIcon';
import useMediaQuery from '../lib/useMediaQuery';
import { MOTIFS, getMotif } from '../lib/songket';
import { PROFILE } from '../data/resume';

const CLOTHS = [
  { id: 'mulberry', name: 'Mulberry', colour: '#4b1237' },
  { id: 'indigo', name: 'Indigo', colour: '#1e2a68' },
  { id: 'emerald', name: 'Emerald', colour: '#0c483e' },
];

export default function Hero({ motif, onMotif, cloth, onCloth }) {
  const desktop = useMediaQuery('(min-width: 1024px)');
  const chosen = getMotif(motif);

  return (
    <header id="top" className="bg-cloth text-white transition-colors duration-700">
      <div className="relative isolate overflow-hidden">
        {desktop && <Cloth motif={motif} panel={0.42} className="-z-10" />}

        <div className="mx-auto grid max-w-7xl lg:min-h-[min(46rem,calc(100svh-9rem))] lg:grid-cols-[58fr_42fr]">
          <div className="flex flex-col justify-center px-5 pb-12 pt-8 sm:px-8 lg:pb-40 lg:pt-14">
            <h1
              aria-label={PROFILE.name.join(' ')}
              className="name-in text-[clamp(3.5rem,8.6vw,7.5rem)] leading-[0.92] tracking-tight"
            >
              {PROFILE.name.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </h1>
            <p className="mt-7 max-w-[34rem] text-pretty text-lg leading-relaxed sm:text-xl">{PROFILE.intro}</p>
            <p className="mt-4 max-w-[34rem] text-pretty text-lg leading-relaxed text-gold">{PROFILE.seeking}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-gold">
                Try my projects
              </a>
              <a href={PROFILE.resume} download="Ahmad-Najmi-Resume.pdf" className="btn-line">
                <Download size={18} aria-hidden="true" /> Download resume
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="p-3 hover:text-gold">
                <Github size={22} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="p-3 hover:text-gold">
                <Linkedin size={22} />
              </a>
            </div>
          </div>

          <div className="relative order-first flex h-[21rem] items-start justify-center overflow-hidden pt-7 sm:h-[26rem] lg:order-none lg:h-auto lg:items-end lg:pt-16">
            {!desktop && <Cloth motif={motif} />}
            <img
              src={`${import.meta.env.BASE_URL}profile.webp`}
              width="760"
              height="1131"
              alt="Ahmad Najmi smiling, wearing a black and white batik shirt"
              className="pointer-events-none relative w-72 drop-shadow-[0_10px_30px_rgb(var(--deep))] sm:w-80 lg:-mb-8 lg:w-[min(25rem,88%)]"
            />
          </div>
        </div>
      </div>

      <div className="relative bg-deep transition-colors duration-700">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-md text-[0.95rem] leading-snug">
            This is songket, the gold-thread cloth of my home state, Terengganu. You’re looking at{' '}
            <strong className="text-gold">{chosen.name}</strong>, the {chosen.meaning}. Pick another
            motif to weave it again.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div role="group" aria-label="Motif" className="grid w-fit grid-cols-4 gap-2 sm:grid-cols-8">
              {MOTIFS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onMotif(m.id)}
                  aria-pressed={motif === m.id}
                  aria-label={`${m.name}, ${m.meaning}`}
                  title={m.name}
                  className="rounded-lg border border-white/25 p-2 text-gold transition-colors hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink"
                >
                  <MotifIcon motif={m} className="h-7 w-7" />
                </button>
              ))}
            </div>
            <div role="group" aria-label="Cloth colour" className="flex gap-3">
              {CLOTHS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onCloth(c.id)}
                  aria-pressed={cloth === c.id}
                  aria-label={`${c.name} cloth`}
                  title={c.name}
                  style={{ background: c.colour }}
                  className="h-10 w-10 rounded-full border-2 border-white/50 transition-transform hover:scale-110 aria-pressed:border-gold aria-pressed:ring-2 aria-pressed:ring-gold"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
