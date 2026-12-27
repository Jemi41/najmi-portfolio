import { useEffect, useRef, useState } from 'react';
import useInView from '../../lib/useInView';

const ITEMS = [
  {
    id: 'bread',
    name: 'White bread',
    price: 3.0,
    art: (
      <>
        <path d="M22 40c-9-3-9-20 6-21h44c15 1 15 18 6 21v40H22z" fill="#d99a4e" />
        <path d="M28 42c-7-3-6-16 4-17h36c10 1 11 14 4 17v32H28z" fill="#f7dfb0" />
      </>
    ),
  },
  {
    id: 'milk',
    name: 'Fresh milk',
    price: 7.5,
    art: (
      <>
        <path d="M32 32l8-16h20l8 16v54H32z" fill="#f4f7fb" />
        <path d="M32 32l8-16h20l8 16z" fill="#c9d8ec" />
        <path d="M32 50h36v20H32z" fill="#2f6fc4" />
      </>
    ),
  },
  {
    id: 'noodles',
    name: 'Cup noodles',
    price: 2.8,
    art: (
      <>
        <path d="M24 30h52l-8 56H32z" fill="#e2503c" />
        <path d="M27 48h46l-3 18H30z" fill="#ffe3a1" />
        <rect x="21" y="23" width="58" height="9" rx="3" fill="#f8f2ea" />
      </>
    ),
  },
  {
    id: 'cola',
    name: 'Canned drink',
    price: 2.2,
    art: (
      <>
        <rect x="32" y="16" width="36" height="70" rx="7" fill="#1f8a6d" />
        <rect x="35" y="13" width="30" height="6" rx="3" fill="#cfd5d8" />
        <path d="M32 58c12-14 24 6 36-10v18c-12 12-24-8-36 8z" fill="#fff" />
      </>
    ),
  },
];

const Art = ({ item, className }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    {item.art}
  </svg>
);

const rm = (n) => `RM ${n.toFixed(2)}`;

export default function CheckoutDemo() {
  const [ref, seen] = useInView(0.5);
  const [scan, setScan] = useState(null); // { item, state: 'looking' | 'found', key }
  const [bill, setBill] = useState([]);
  const timer = useRef();
  const count = useRef(0);
  const touched = useRef(false);

  const place = (item) => {
    clearTimeout(timer.current);
    const key = ++count.current;
    setScan({ item, state: 'looking', key });
    timer.current = setTimeout(() => {
      setScan({ item, state: 'found', key });
      setBill((prev) => [...prev, { ...item, key }].slice(-6));
    }, 800);
  };

  // Scan one item when the demo first appears, to show what it does.
  useEffect(() => {
    if (seen && !touched.current) place(ITEMS[0]);
    return () => clearTimeout(timer.current);
  }, [seen]);

  const total = bill.reduce((sum, item) => sum + item.price, 0);

  return (
    <div ref={ref} className="demo">
      <p className="font-semibold">Put something in front of the camera</p>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              touched.current = true;
              place(item);
            }}
            className="group rounded-xl bg-silk px-1 pb-2.5 pt-2 text-xs font-medium leading-tight transition-colors hover:bg-white sm:text-sm"
          >
            <Art item={item} className="mx-auto mb-1 h-14 w-14 transition-transform group-hover:-translate-y-1 sm:h-16 sm:w-16" />
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-deep sm:aspect-auto sm:min-h-64">
          {scan ? (
            <div key={scan.key} className="absolute inset-0 grid place-items-center">
              <div className="relative">
                <Art item={scan.item} className="h-32 w-32 sm:h-40 sm:w-40" />
                {scan.state === 'found' && (
                  <div className="box-in absolute -inset-1 rounded border-[3px] border-gold">
                    <span className="absolute -top-[3px] left-[-3px] -translate-y-full whitespace-nowrap bg-gold px-2 py-0.5 text-sm font-semibold text-ink">
                      {scan.item.name}
                    </span>
                  </div>
                )}
              </div>
              {scan.state === 'looking' && <div className="scan-line absolute inset-x-0 h-0.5 bg-gold shadow-[0_0_18px_4px_#e6b84f]" />}
            </div>
          ) : (
            <p className="absolute inset-0 grid place-items-center p-6 text-center text-white">Choose an item to scan it</p>
          )}
        </div>

        <div className="flex min-h-32 flex-col rounded-xl bg-white p-4 sm:min-h-64" aria-live="polite">
          <ul className="grid gap-1.5">
            {bill.map((item) => (
              <li key={item.key} className="row-in flex justify-between rounded tabular-nums">
                <span>{item.name}</span>
                <span>{rm(item.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between border-t-2 border-dashed border-cloth/25 pt-3">
            <button type="button" className="link text-sm" onClick={() => { setBill([]); setScan(null); }}>
              Clear bill
            </button>
            <span className="wide text-xl font-bold tabular-nums">{rm(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
