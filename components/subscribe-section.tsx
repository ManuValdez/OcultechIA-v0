import { ArrowUpRight, Camera, Play } from 'lucide-react'
import { links } from '@/lib/site-data'

const channels = [
  {
    href: links.youtubeSubscribe,
    label: 'YouTube',
    handle: '@ocultechia',
    description: 'Episódios completos, transmissões e dossiês em vídeo.',
    icon: Play,
    cta: 'Inscrever-se no canal',
  },
  {
    href: links.instagram,
    label: 'Instagram',
    handle: '@ocultechia',
    description: 'Fragmentos, pistas visuais e bastidores das investigações.',
    icon: Camera,
    cta: 'Seguir o perfil',
  },
]

export function SubscribeSection() {
  return (
    <section id="inscrever" aria-labelledby="inscrever-title" className="border-b border-border grid-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">// Canal de recepção</p>
          <h2 id="inscrever-title" className="font-mono text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Receba cada novo registro antes que ele seja apagado.
          </h2>
          <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
            Conecte-se aos canais oficiais e seja notificado quando um novo dossiê for desclassificado.
          </p>
        </div>

        <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
          {channels.map(({ href, label, handle, description, icon: Icon, cta }) => (
            <li key={label} className="flex">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col gap-6 bg-card p-6 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center border border-border text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{handle}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-mono text-lg font-semibold">{label}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
                <span className="mt-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary">
                  {cta}
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
