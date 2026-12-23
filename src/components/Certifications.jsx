import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="Certifications">
          Courses on Internet governance and infrastructure from the Internet Society (ISOC). Each one can be
          verified online.
        </SectionHeading>

        <ul className="grid gap-5 md:grid-cols-3">
          {certifications.map((c, i) => (
            <li key={c.title} className="surface relative flex flex-col overflow-hidden p-6" data-reveal style={{ '--d': `${i * 70}ms` }}>
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-accent" />
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.issuer}</p>
              <dl className="mt-4 space-y-1 text-sm">
                <div className="flex gap-2">
                  <dt className="text-muted">Issued</dt>
                  <dd className="font-medium">{c.issued}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted">Credential ID</dt>
                  <dd className="font-medium">{c.credentialId}</dd>
                </div>
              </dl>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline mt-6 w-full"
              >
                Verify credential
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">for {c.title} (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
