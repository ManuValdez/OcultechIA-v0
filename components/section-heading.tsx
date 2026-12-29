export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 id={id} className="font-mono text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
    </div>
  )
}
