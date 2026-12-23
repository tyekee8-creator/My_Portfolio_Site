import { Check, ExternalLink } from 'lucide-react'
import { asset } from '../lib/asset'
import BrandIcon from './BrandIcon'
import { siGithub } from 'simple-icons'

function ProjectVisual({ project, host }) {
  const Icon = project.icon
  if (project.image) {
    return (
      <img
        src={asset(project.image)}
        alt={`Screenshot of ${project.name}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    )
  }
  return (
    <div className="flex h-full min-h-[12rem] flex-col bg-bg-soft">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-bg px-3 py-1 text-xs text-muted">{host}</span>
      </div>
      <div
        className="grid flex-1 place-items-center"
        style={{ background: 'radial-gradient(ellipse at center, var(--glow), transparent 70%)' }}
      >
        <span className="grid h-16 w-16 place-items-center rounded-2xl border border-accent/40 bg-panel text-accent shadow-[var(--shadow)]">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}

export default function ProjectCard({ project, index = 0 }) {
  const host = new URL(project.live).host
  const featured = project.featured

  return (
    <article
      data-reveal
      style={{ '--d': `${(index % 2) * 80}ms` }}
      className={`surface group flex overflow-hidden transition-colors hover:border-accent/60 ${
        featured ? 'flex-col lg:col-span-2 lg:flex-row' : 'flex-col'
      }`}
    >
      <div className={`p-3 ${featured ? 'lg:w-[46%] lg:shrink-0' : ''}`}>
        <div className="h-full overflow-hidden rounded-xl border border-line">
          <ProjectVisual project={project} host={host} />
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:p-8 lg:pl-5' : 'pt-3'}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">{project.category}</span>
          <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">Web app</span>
          {featured && (
            <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">Featured</span>
          )}
        </div>

        <h3 className={`mt-4 font-semibold tracking-tight text-fg ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
          {project.name}
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{project.description}</p>

        {project.features?.length > 0 && (
          <ul className="mt-4 space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-fg">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {(project.stack?.length > 0 || project.deployedOn) && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack?.map((t) => (
              <li key={t} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">
                {t}
              </li>
            ))}
            {project.deployedOn && (
              <li className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">
                Deployed on {project.deployedOn}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Live Demo
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">
              of {project.name} (opens in new tab)
            </span>
          </a>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <BrandIcon icon={siGithub} className="h-4 w-4" />
              GitHub
              <span className="sr-only">repository for {project.name} (opens in new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
