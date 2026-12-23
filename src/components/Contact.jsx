import { useRef, useState } from 'react'
import { Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { siLinktree } from 'simple-icons'
import { siLinkedin } from '../data/linkedin'
import { profile } from '../data/site'
import BrandIcon from './BrandIcon'
import SectionHeading from './SectionHeading'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const errors = {}
  if (v.name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Enter a valid email address, like name@example.com.'
  if (v.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-[#f87171] [html[data-theme=light]_&]:text-[#b91c1c]">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = (error) =>
  `w-full rounded-xl border bg-bg px-4 py-3 text-[0.95rem] text-fg placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/60 ${
    error ? 'border-[#f87171]' : 'border-line focus:border-accent'
  }`

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const formRef = useRef(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setSent(false)
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onBlur = (e) => {
    const { name } = e.target
    const found = validate(values)[name]
    setErrors((er) => ({ ...er, [name]: found }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = ['name', 'email', 'message'].find((k) => found[k])
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus()
      return
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()} (${values.email.trim()})`)
    setSent(true)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const rowClass =
    'group flex min-w-0 items-center gap-4 rounded-xl border border-line bg-panel px-4 py-3.5 transition-colors hover:border-accent'

  return (
    <section id="contact" className="border-t border-line bg-bg-soft py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="Let&rsquo;s build something together">
          Open to software engineering roles and collaborations in full-stack web development and digital
          transformation. Send a message or reach me directly.
        </SectionHeading>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="space-y-3" data-reveal>
            <div className={rowClass}>
              <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${profile.email}`} className="min-w-0 flex-1">
                <span className="block text-xs text-muted">Email</span>
                <span className="block truncate text-[0.95rem] font-medium">{profile.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <span className="sr-only" role="status">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            <a href={profile.phoneHref} className={rowClass}>
              <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs text-muted">Phone</span>
                <span className="block text-[0.95rem] font-medium">{profile.phone}</span>
              </span>
            </a>

            <a href="https://www.linkedin.com/in/thomas-s-yekee-109bba378" target="_blank" rel="noopener noreferrer" className={rowClass}>
              <BrandIcon icon={siLinkedin} className="h-5 w-5 shrink-0 text-accent" />
              <span className="min-w-0">
                <span className="block text-xs text-muted">LinkedIn</span>
                <span className="block break-words text-[0.95rem] font-medium">linkedin.com/in/thomas-s-yekee</span>
              </span>
              <span className="sr-only">(opens in new tab)</span>
            </a>

            <a href="https://linktr.ee/thomas_yekee" target="_blank" rel="noopener noreferrer" className={rowClass}>
              <BrandIcon icon={siLinktree} className="h-5 w-5 shrink-0 text-accent" />
              <span className="min-w-0">
                <span className="block text-xs text-muted">All profiles</span>
                <span className="block break-words text-[0.95rem] font-medium">linktr.ee/thomas_yekee</span>
              </span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </div>

          <form ref={formRef} onSubmit={onSubmit} noValidate className="surface space-y-5 p-6 sm:p-8" data-reveal style={{ '--d': '80ms' }}>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Send a message</h3>
              <p className="mt-1 text-sm text-muted">
                This opens your email app with the message filled in, addressed to {profile.email}.
              </p>
            </div>

            <Field id="name" label="Name" error={errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder="Your name"
                className={inputClass(errors.name)}
              />
            </Field>

            <Field id="email" label="Email" error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="you@example.com"
                className={inputClass(errors.email)}
              />
            </Field>

            <Field id="message" label="Message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby={errors.message ? 'message-error' : undefined}
                placeholder="Tell me about the role or project"
                className={`${inputClass(errors.message)} resize-y`}
              />
            </Field>

            <button type="submit" className="btn btn-primary w-full">
              <Send className="h-4 w-4" aria-hidden="true" />
              Send message
            </button>

            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm text-accent">
              {sent
                ? `Your email app should open with the message ready to send. If nothing opens, write to ${profile.email} directly.`
                : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

