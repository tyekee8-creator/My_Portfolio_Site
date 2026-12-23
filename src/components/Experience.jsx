import { Award, Briefcase, Check, GraduationCap } from 'lucide-react'
import { achievements, education, experience } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-bg-soft py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="Experience and education">
          Professional experience and the academic foundation behind it.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div data-reveal>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
              <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
              Experience
            </h3>
            <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-8">
              {experience.map((job) => (
                <li key={job.role + job.organisation} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.9rem] top-6 h-3 w-3 rounded-full border-2 border-accent bg-bg-soft sm:-left-[2.4rem]"
                  />
                  <article className="surface p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-lg font-semibold tracking-tight">{job.role}</h4>
                      <p className="text-sm text-muted">{job.dates}</p>
                    </div>
                    <p className="mt-1 font-medium text-accent">{job.organisation}</p>
                    <ul className="mt-4 space-y-2">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6" data-reveal style={{ '--d': '80ms' }}>
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
                <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                Education
              </h3>
              <article className="surface p-6">
                <h4 className="text-lg font-semibold tracking-tight">{education.degree}</h4>
                <p className="mt-1 font-medium text-accent">{education.institution}</p>
                <p className="mt-1 text-sm text-muted">
                  {education.place} &middot; {education.dates}
                </p>
                <p className="mt-4 inline-flex w-fit rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                  {education.status}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{education.summary}</p>
                <p className="mt-3 text-sm text-muted">{education.note}</p>
              </article>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                Achievement
              </h3>
              {achievements.map((a) => (
                <article key={a.title} className="surface p-6">
                  <h4 className="text-base font-semibold tracking-tight">{a.title}</h4>
                  <p className="mt-1 text-sm font-medium text-accent">{a.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
