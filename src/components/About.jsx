import { aboutFacts, aboutParagraphs } from '../data/site'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="About me">
          Software engineering with a focus on practical, well-designed products.
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="space-y-5 text-base leading-[1.8] text-muted sm:text-[1.0625rem]" data-reveal>
            {aboutParagraphs.map((p) => (
              <p key={p} className="max-w-[65ch]">
                {p}
              </p>
            ))}
          </div>

          <dl className="surface divide-y divide-line self-start" data-reveal style={{ '--d': '100ms' }}>
            {aboutFacts.map((f) => (
              <div key={f.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="text-sm font-medium text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
