import { CERTIFICATE, EDUCATION, LANGUAGES } from '../data/resume';

export default function Education() {
  return (
    <section id="education" className="shell pt-20 sm:pt-28">
      <h2 className="section-title">Education</h2>
      <div className="mt-10 grid gap-10">
        {EDUCATION.map((entry) => (
          <article
            key={entry.id}
            id={`entry-${entry.id}`}
            className="-m-4 grid gap-4 rounded-2xl p-4 md:grid-cols-[13rem_1fr] md:gap-8"
          >
            <p>
              <span className="wide block text-5xl font-bold tabular-nums text-cloth">{entry.cgpa}</span>
              <span className="text-muted">{entry.id === 'degree' ? 'Current CGPA' : 'CGPA'}</span>
            </p>
            <div>
              <h3 className="text-xl font-bold leading-snug sm:text-2xl">{entry.title}</h3>
              <p className="mt-1 font-medium text-cloth">{entry.place}</p>
              <p className="text-muted">{entry.period}</p>
              {entry.points.length > 0 && (
                <ul className="mt-4 grid max-w-2xl gap-2.5 leading-relaxed">
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
        <div id="entry-certificate" className="-m-4 grid gap-4 rounded-2xl p-4 md:grid-cols-[13rem_1fr] md:gap-8">
          <h3 className="text-muted">Certification</h3>
          <p>
            <span className="block text-lg font-bold">{CERTIFICATE.title}</span>
            <span className="text-muted">{CERTIFICATE.issuer}</span>
          </p>
          <h3 className="text-muted">Languages</h3>
          <p className="text-lg font-medium">{LANGUAGES}</p>
        </div>
      </div>
    </section>
  );
}
