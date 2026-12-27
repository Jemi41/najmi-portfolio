import { useEffect, useRef, useState } from 'react';
import { Cpu, Database, Nfc, Server } from 'lucide-react';

const CARDS = ['You', 'Classmate A', 'Classmate B'];
const STAGES = [
  { label: 'RFID reader', icon: Nfc },
  { label: 'ESP32', icon: Cpu },
  { label: 'Flask server', icon: Server },
  { label: 'Database', icon: Database },
];
const STEP_MS = 420;

export default function AttendanceDemo() {
  const [tapped, setTapped] = useState(null);
  const [stage, setStage] = useState(-1);
  const [log, setLog] = useState([]);
  const [notice, setNotice] = useState('');
  const timer = useRef();

  useEffect(() => () => clearInterval(timer.current), []);

  const tap = (name) => {
    if (tapped) return;
    setTapped(name);
    setNotice('');
    setStage(0);
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      if (step < STAGES.length) {
        setStage(step);
        return;
      }
      clearInterval(timer.current);
      setTapped(null);
      setStage(-1);
      if (log.some((row) => row.name === name)) {
        setNotice(`${name}: already marked present.`);
      } else {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setLog((prev) => [...prev, { name, time }]);
      }
    }, STEP_MS);
  };

  return (
    <div className="demo">
      <p className="font-semibold">Tap a student card</p>
      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {CARDS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => tap(name)}
            className={`flex aspect-[1.6] flex-col justify-between rounded-xl bg-cloth p-3 text-left text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 sm:p-4 sm:text-base ${
              tapped === name ? 'translate-y-3 ring-4 ring-gold hover:translate-y-3' : ''
            }`}
          >
            <span className="h-4 w-6 rounded-sm bg-gold sm:h-5 sm:w-7" aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>

      <ol className="mt-6 grid grid-cols-4 rounded-xl bg-silk px-2 py-5">
        {STAGES.map(({ label, icon: Icon }, i) => (
          <li key={label} className="relative text-center text-xs font-medium sm:text-sm">
            {i > 0 && (
              <span aria-hidden="true" className="absolute right-1/2 top-6 h-0.5 w-full bg-cloth/20">
                <span className={`block h-full origin-left bg-gold transition-transform duration-300 ${stage >= i ? 'scale-x-100' : 'scale-x-0'}`} />
              </span>
            )}
            <span
              className={`relative mx-auto mb-2 grid h-12 w-12 place-items-center rounded-full border-2 transition-colors duration-200 ${
                stage >= i ? 'border-gold bg-gold text-ink' : 'border-cloth/20 bg-white text-cloth'
              }`}
            >
              <Icon size={22} aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ol>

      <div className="mt-3 min-h-44 rounded-xl bg-white p-4" aria-live="polite">
        <p className="font-semibold">Attendance log</p>
        {log.length === 0 && <p className="mt-2 text-muted">No one has tapped in yet.</p>}
        <ul className="mt-2 grid gap-1">
          {log.map((row) => (
            <li key={row.name} className="row-in grid grid-cols-[1fr_auto_auto] gap-4 rounded py-0.5 tabular-nums">
              <span>{row.name}</span>
              <span className="font-medium text-[#13694f]">Present</span>
              <span className="text-muted">{row.time}</span>
            </li>
          ))}
        </ul>
        {notice && <p className="mt-2 text-sm text-muted">{notice}</p>}
      </div>
    </div>
  );
}
