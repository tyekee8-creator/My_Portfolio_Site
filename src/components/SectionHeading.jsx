export default function SectionHeading({ title, children }) {
  return (
    <div data-reveal className="mb-10 max-w-2xl sm:mb-12">
      <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </div>
  )
}
