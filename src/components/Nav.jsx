import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resume';

const LINKS = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['activities', 'Activities'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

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
    ['top', ...LINKS.map(([id]) => id)].forEach((id) =>
      observer.observe(document.getElementById(id)),
    );
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `border-b-2 py-1 font-medium transition-colors hover:text-gold ${
      current === id ? 'border-gold text-gold' : 'border-transparent text-white'
    }`;

  return (
    <nav aria-label="Main" className="sticky top-0 z-30 bg-deep transition-colors duration-700">
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="wide whitespace-nowrap text-lg font-bold text-white hover:text-gold">
          Ahmad Najmi
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass(id)} aria-current={current === id || undefined}>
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
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <ul className="shell absolute inset-x-0 grid gap-1 bg-deep pb-6 text-lg lg:hidden">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`inline-block ${linkClass(id)}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
