import { useState } from 'react';
import { SKILLS, SKILL_FILTERS } from '../data/resume';

export default function Skills() {
  const [filter, setFilter] = useState(null);

  return (
    <section id="skills" className="shell pt-20 sm:pt-28">
      <h2 className="section-title">Skills</h2>
      <p className="mt-4 text-lg text-muted">Choose a project or internship to see what I used there.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {SKILL_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="choice"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(filter === f.id ? null : f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <dl className="mt-10 grid gap-7">
        {SKILLS.map(({ group, items }) => (
          <div key={group} className="grid gap-2 md:grid-cols-[13rem_1fr] md:gap-8">
            <dt className="font-medium text-muted md:pt-1.5">{group}</dt>
            <dd>
              <ul className="wide -ml-2 flex flex-wrap gap-x-2 gap-y-0.5 text-base font-semibold sm:text-2xl">
                {items.map((skill) => {
                  const on = filter && skill.used?.includes(filter);
                  return (
                    <li
                      key={skill.name}
                      className={`rounded-md px-2 py-0.5 transition-all duration-300 ${
                        on ? 'bg-gold text-ink' : filter ? 'text-ink/35' : 'text-ink'
                      }`}
                    >
                      {skill.name}
                      {on && <span className="sr-only"> (used)</span>}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
