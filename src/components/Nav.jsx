import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resume';
import flash from '../lib/flash';

// Sections with a third value open a list of links; the ids are on the page elements.
const LINKS = [
  ['projects', 'Projects', [
    ['teja', 'TEJA'],
    ['songket', 'Songket-AI'],
    ['checkout', 'Automated Retail Checkout'],
  ]],
  ['experience', 'Experience', [
    ['experience', 'Timeline'],
    ['entry-jkr', 'IT Intern, JKR'],
    ['entry-grounded', 'Web Developer Intern, Grounded Learning'],
    ['entry-grab', 'E-Hailing Driver, GrabCar'],
    ['entry-foodpanda', 'Food Delivery Rider, Foodpanda'],
  ]],
  ['skills', 'Skills'],
  ['education', 'Education', [
    ['entry-degree', 'Bachelor’s degree, UTeM'],
    ['entry-diploma', 'Diploma, UniMAP'],
    ['entry-certificate', 'Certification'],
  ]],
  ['activities', 'Activities'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState(''); // Id of the section whose list is open.
  const [current, setCurrent] = useState('');
  const navRef = useRef(null);

  const close = () => {
    setOpen(false);
    setSubmenu('');
  };

  // Close the menus on Escape or a tap anywhere else on the page.
  useEffect(() => {
    if (!open && !submenu) return undefined;
    const onKey = (event) => event.key === 'Escape' && close();
    const onPointer = (event) => !navRef.current.contains(event.target) && close();
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, submenu]);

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

  const follow = (id) => {
    close();
    if (id.startsWith('entry-')) flash(document.getElementById(id));
  };

  const renderLinks = (listClass) =>
    LINKS.map(([id, label, items]) => (
      <li key={id} className="relative">
        {items ? (
          <button
            type="button"
            aria-expanded={submenu === id}
            onClick={() => setSubmenu(submenu === id ? '' : id)}
            className={`inline-flex items-center gap-1.5 ${linkClass(id)}`}
          >
            {label}
            <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-300 ${submenu === id ? 'rotate-180' : ''}`} />
          </button>
        ) : (
          <a href={`#${id}`} onClick={close} className={`inline-block ${linkClass(id)}`} aria-current={current === id || undefined}>
            {label}
          </a>
        )}
        {items && submenu === id && (
          <ul className={`menu-in ${listClass}`}>
            {items.map(([itemId, itemLabel]) => (
              <li key={itemId}>
                <a href={`#${itemId}`} onClick={() => follow(itemId)} className="block py-2 font-medium text-white transition-colors hover:text-gold">
                  {itemLabel}
                </a>
              </li>
            ))}
          </ul>
        )}
      </li>
    ));

  return (
    <nav ref={navRef} aria-label="Main" className="sticky top-0 z-30 bg-deep transition-colors duration-700">
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="wide whitespace-nowrap text-lg font-bold text-white hover:text-gold">
          Ahmad Najmi
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {renderLinks('absolute -left-5 top-full mt-4 w-max rounded-b-xl bg-deep px-5 pb-3 pt-1')}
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
        <ul className="shell absolute inset-x-0 grid max-h-[calc(100dvh-4rem)] gap-1 overflow-y-auto bg-deep pb-6 text-lg lg:hidden">
          {renderLinks('mb-2 ml-1 mt-1 border-l-2 border-gold pl-4')}
        </ul>
      )}
    </nav>
  );
}
