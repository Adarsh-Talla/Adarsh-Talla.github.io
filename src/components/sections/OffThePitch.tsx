import { LANGUAGES, OFF_THE_PITCH } from '../../data/honours';

export function OffThePitch() {
  return (
    <section
      id="off-the-pitch"
      aria-labelledby="off-the-pitch-heading"
      className="border-b border-hairline py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
              Beyond Work
            </p>
            <h2
              id="off-the-pitch-heading"
              className="mt-2 text-balance font-display text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl"
            >
              Off the Pitch
            </h2>
          </div>

          {/* Clean mono language pills */}
          <ul
            aria-label="Languages spoken: English, Hindi, Telugu, German A2"
            className="inline-flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink tabular-nums"
          >
            {LANGUAGES.map((lang) => (
              <li
                key={lang}
                className="rounded-full border border-hairline bg-surface px-3 py-1 font-medium"
              >
                {lang}
              </li>
            ))}
          </ul>
        </div>

        {/* Minimalist 3-column editorial strip */}
        <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
          {OFF_THE_PITCH.map((col, i) => (
            <div
              key={col.id}
              className={
                i === 0
                  ? 'py-6 md:pr-8'
                  : i === 1
                    ? 'py-6 md:px-8'
                    : 'py-6 md:pl-8'
              }
            >
              <h3 className="font-mono text-[11px] font-medium tracking-[0.08em] text-emerald-accessible uppercase">
                {col.label}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((entry) => (
                  <li key={entry} className="text-sm leading-relaxed text-muted">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
