import { ArrowUpRight } from 'lucide-react';
import { EDUCATION, EXPERIENCE, LEADERSHIP } from '../../data/profile';
import { LAB_PROJECTS } from '../../data/projects';

export function ExperienceBento() {
  return (
    <section id="experience" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
            Track Record & Lab
          </p>
          <h2 className="mt-2 text-balance font-display text-4xl leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
            Experience, Strategy & Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Executive Timeline (Left 7 cols) */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-7">
              <h3 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                Work Experience
              </h3>
              <div className="mt-5 space-y-7">
                {EXPERIENCE.map((item, idx) => (
                  <article
                    key={item.id}
                    className={idx > 0 ? 'border-t border-hairline pt-6' : ''}
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h4 className="text-lg font-semibold text-ink">{item.role}</h4>
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.org} · {item.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/90">
                      {item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline pt-3.5">
                      {item.highlights.map((h) => (
                        <div key={h.label} className="inline-flex items-baseline gap-1.5">
                          <span className="font-mono text-[11px] text-muted">{h.label}</span>
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums ${
                              h.positive ? 'text-emerald-accessible' : 'text-ink'
                            }`}
                          >
                            {h.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-hairline bg-surface p-6"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted tabular-nums">
                    <span>{edu.period}</span>
                    <span className="font-semibold text-emerald-accessible">{edu.score}</span>
                  </div>
                  <h4 className="mt-2.5 text-base font-semibold text-ink">{edu.degree}</h4>
                  <p className="mt-0.5 text-sm text-muted">{edu.institution}</p>
                  <p className="mt-3 text-xs leading-relaxed text-muted">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Leadership + Off the Pitch / Lab */}
          <div className="space-y-5 lg:col-span-5">
            {/* Campus Leadership */}
            <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-7">
              <h3 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                Campus Leadership · MANIT Bhopal
              </h3>
              <ul className="mt-5 space-y-4">
                {LEADERSHIP.map((role) => (
                  <li key={role.title} className="border-b border-hairline pb-4 last:border-b-0 last:pb-0">
                    <p className="text-sm font-semibold text-ink">{role.title}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">{role.org}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{role.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Off the Pitch / Lab */}
            <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">
                  Off the Pitch / Lab
                </h3>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  {LAB_PROJECTS.length} entries
                </span>
              </div>

              <div className="mt-5 divide-y divide-hairline">
                {LAB_PROJECTS.map((lab) => (
                  <div
                    key={lab.id}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-semibold text-ink">{lab.title}</h4>
                      <span className="shrink-0 font-mono text-[11px] font-medium text-emerald-accessible tabular-nums">
                        {lab.metric}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      {lab.tag} · {lab.year}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{lab.summary}</p>
                    {(lab.liveUrl || lab.repoUrl) && (
                      <div className="mt-3 flex items-center gap-4">
                        {lab.liveUrl && (
                          <a
                            href={lab.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[32px] items-center gap-1 font-mono text-[11px] font-medium text-ink underline-offset-4 transition-colors hover:text-emerald-accessible hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {lab.repoUrl && (
                          <a
                            href={lab.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[32px] items-center gap-1 font-mono text-[11px] font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
