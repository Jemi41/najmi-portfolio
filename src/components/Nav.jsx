import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resume';

// The projects listed under "Projects", by their id in resume.js.
const PROJECT_LINKS = [
  ['teja', 'TEJA'],
  ['songket', 'Songket-AI'],
  ['checkout', 'Automated Retail Checkout'],
];

const LINKS = [
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['activities', 'Activities'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const navRef = useRef(null);

  const close = () => {
    setOpen(false);
    setProjectsOpen(false);
  };

  // Close the menus on Escape or a tap anywhere else on the page.
  useEffect(() => {
    if (!open && !projectsOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && close();
    const onPointer = (event) => !navRef.current.contains(event.target) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, projectsOpen]);

  // Mark the section that crosses the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', 'projects', ...LINKS.map(([id]) => id)].forEach((id) =>
      observer.observe(document.getElementById(id)),
    );
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `border-b-2 py-1 font-medium transition-colors hover:text-gold ${
      current === id ? 'border-gold text-gold' : 'border-transparent text-white'
    }`;

  const projectsButton = (
    <button
      type="button"
      aria-expanded={projectsOpen}
      onClick={() => setProjectsOpen(!projectsOpen)}
      className={`inline-flex items-center gap-1.5 ${linkClass('projects')}`}
    >
      Projects
      <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-300 ${projectsOpen ? 'rotate-180' : ''}`} />
    </button>
  );
  const projectLinks = PROJECT_LINKS.map(([id, label]) => (
    <li key={id}>
      <a href={`#${id}`} onClick={close} className="block whitespace-nowrap py-2 font-medium text-white transition-colors hover:text-gold">
        {label}
      </a>
    </li>
  ));

  return (
    <nav ref={navRef} aria-label="Main" className="sticky top-0 z-30 bg-deep transition-colors duration-700">
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="wide whitespace-nowrap text-lg font-bold text-white hover:text-gold">
          Ahmad Najmi
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          <li className="relative">
            {projectsButton}
            {projectsOpen && <ul className="menu-in absolute -left-5 top-full mt-4 rounded-b-xl bg-deep px-5 pb-3 pt-1">{projectLinks}</ul>}
          </li>
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={close} className={linkClass(id)} aria-current={current === id || undefined}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gold px-4 py-2 font-semibold text-ink transition-colors hover:bg-white"
            >
              Resume
            </a>
          </li>
        </ul>
        <button
          type="button"
          className="-mr-2 p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <ul className="shell absolute inset-x-0 grid gap-1 bg-deep pb-6 text-lg lg:hidden">
          <li>
            {projectsButton}
            {projectsOpen && <ul className="menu-in mb-2 ml-1 mt-1 border-l-2 border-gold pl-4">{projectLinks}</ul>}
          </li>
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={close} className={`inline-block ${linkClass(id)}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
