import { navItems, profile, socials } from '../data/site'
import BrandIcon from './BrandIcon'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.title}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition-colors hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex items-center gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in new tab)`}
                className="text-muted transition-colors hover:text-accent"
              >
                <BrandIcon icon={s.icon} className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="container-page mt-8 text-sm text-muted">&copy; {Math.max(2027, new Date().getFullYear())} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
