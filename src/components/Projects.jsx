import { moreProjects, projects } from '../data/site'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

function CompactCard({ project, index, wide }) {
  const Icon = project.icon
  return (
    <article
      data-reveal
      style={{ '--d': `${(index % 3) * 70}ms` }}
      className={`surface flex flex-col p-6 transition-colors hover:border-accent/60 ${wide ? 'lg:col-span-3' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex flex-wrap justify-end gap-2">
          {project.status && (
            <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{project.status}</span>
          )}
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
            {project.category}
          </span>
        </div>
      </div>
      <h4 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{project.name}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
      {project.stack?.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default function Projects() {
  const shown = moreProjects.filter((p) => ['findit', 'eduverify', 'smartservice'].includes(p.id))
  const wideLast = shown.length % 3 === 1
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="Featured projects">
          Live applications across education, healthcare, business and transport. Each one is deployed and
          open to explore.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading title="More projects">
            More systems and prototypes I have designed and built.
          </SectionHeading>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => (
              <CompactCard key={p.id} project={p} index={i} wide={wideLast && i === shown.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


