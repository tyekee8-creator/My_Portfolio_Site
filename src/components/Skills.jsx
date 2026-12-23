import { skillGroups, workingStyle } from '../data/site'
import BrandIcon from './BrandIcon'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-bg-soft py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="Technical skills">
          The languages, frameworks and tools I use to build and ship software.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const GroupIcon = group.icon
            return (
              <article key={group.title} className="surface p-6" data-reveal style={{ '--d': `${(i % 3) * 70}ms` }}>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <GroupIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const Glyph = item.glyph
                    return (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg px-3 py-2 text-sm font-medium text-fg"
                      >
                        {item.brand ? (
                          <BrandIcon icon={item.brand} className="h-4 w-4 text-accent" />
                        ) : (
                          <Glyph className="h-4 w-4 text-accent" aria-hidden="true" />
                        )}
                        {item.name}
                      </li>
                    )
                  })}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="mt-12" data-reveal>
          <h3 className="text-sm font-medium text-muted">How I work</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {workingStyle.map((s) => (
              <li key={s} className="rounded-full border border-line px-4 py-1.5 text-sm text-fg">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
