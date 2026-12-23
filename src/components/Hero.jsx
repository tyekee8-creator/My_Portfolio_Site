import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { profile, socials } from '../data/site'
import { asset } from '../lib/asset'
import BrandIcon from './BrandIcon'

export default function Hero() {
  const delay = (ms) => ({ '--d': `${ms}ms` })

  return (
    <section id="top" className="relative isolate overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-16 lg:pt-20">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <p
            className="hero-in inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 py-1.5 pl-3 pr-4 text-sm text-muted"
            style={delay(0)}
          >
            <span className="pulse-dot relative inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Open to software engineering roles
          </p>

          <h1
            className="hero-in mt-6 text-[2.1rem] font-bold min-[380px]:text-4xl leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-7xl"
            style={delay(80)}
          >
            {profile.name}
          </h1>

          <p className="hero-in mt-4 flex flex-col items-start gap-2 text-xl font-medium leading-snug text-accent sm:block sm:text-xl lg:text-2xl" style={delay(160)}>
            {[profile.title.split(' | ').slice(0, 2), profile.title.split(' | ').slice(2)].map((row, r) => (
              <span key={r} className="flex flex-wrap gap-2 sm:block">
                {row.map((t, i) => (
                  <span key={t} className="whitespace-nowrap rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-[0.95rem] sm:inline sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:[font-size:inherit]">
                    {t}
                    {i === 0 && row.length > 1 && (
                      <span className="mx-2 hidden text-accent/50 sm:inline" aria-hidden="true">|</span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </p>

          <p
            className="hero-in mt-6 max-w-xl text-lg font-medium leading-snug text-fg sm:text-xl"
            style={delay(240)}
          >
            &ldquo;{profile.headline}&rdquo;
          </p>

          <p className="hero-in mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg" style={delay(320)}>
            {profile.intro}
          </p>

          <div className="hero-in mt-9 flex flex-wrap gap-3" style={delay(400)}>
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
            <a href={asset(profile.resume)} download className="btn btn-outline">
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>

          <ul className="hero-in mt-8 flex items-center gap-3" style={delay(480)} aria-label="Social links">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in new tab)`}
                  title={s.label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <BrandIcon icon={s.icon} className="h-5 w-5" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                title="Email"
                className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-in relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-none" style={delay(200)}>
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-accent/40 sm:translate-x-4 sm:translate-y-4"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel shadow-[var(--shadow)]">
            <picture>
              <source
                type="image/webp"
                srcSet={`${asset('profile-480.webp')} 480w, ${asset('profile-800.webp')} 800w, ${asset('profile-1080.webp')} 1080w`}
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 416px, 352px"
              />
              <img
                src={asset('profile-800.jpg')}
                width="800"
                height="800"
                alt="Portrait of Thomas S. Yekee wearing a navy blazer over a blue checked shirt"
                fetchPriority="high"
                decoding="async"
                className="aspect-square h-auto w-full object-cover object-top"
              />
            </picture>
          </div>
          <div className="surface absolute -bottom-5 left-4 flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium sm:left-6">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            {profile.location}
          </div>
        </div>
      </div>
    </section>
  )
}
