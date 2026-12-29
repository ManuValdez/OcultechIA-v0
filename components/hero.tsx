import { ArrowUpRight, Camera, Play } from 'lucide-react'
import { links } from '@/lib/site-data'

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden border-b border-border grid-paper">
      <div className="pointer-events-none absolute inset-0 scanlines" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-20 pt-36 md:px-6 md:pb-28 md:pt-44">
        <p
          className="animate-reveal inline-flex w-fit items-center gap-3 border border-border bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
          style={{ animationDelay: '0ms' }}
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-primary glow" />
          </span>
          Sistema ativo // Indexação de anomalias
        </p>

        <h1
          className="animate-reveal max-w-4xl font-mono text-4xl font-semibold leading-[1.08] tracking-tight text-balance md:text-6xl"
          style={{ animationDelay: '120ms' }}
        >
          O que a internet tentou apagar <span className="text-muted-foreground">—</span> e o que a IA anda{' '}
          <span className="relative whitespace-nowrap text-primary">
            desenterrando.
            <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full bg-primary/60" />
          </span>
        </h1>

        <p
          className="animate-reveal -mt-4 font-mono text-sm tracking-wide text-muted-foreground"
          style={{ animationDelay: '180ms' }}
        >
          Now on GitHub <span aria-hidden="true">—</span> <span className="text-primary">@ocultechia</span>.
        </p>

        <p
          className="animate-reveal max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty"
          style={{ animationDelay: '240ms' }}
        >
          Investigamos falhas na matriz digital, arquivos esquecidos, bastidores da inteligência artificial e enigmas
          nos limites dos sistemas.
        </p>

        <div className="animate-reveal flex flex-wrap gap-3" style={{ animationDelay: '360ms' }}>
          <a
            href={links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-primary px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-primary-foreground glow transition-opacity hover:opacity-90"
          >
            <Play className="size-4 fill-current" aria-hidden="true" />
            Assistir no YouTube
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-border bg-card px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider transition-colors hover:border-foreground"
          >
            <Camera className="size-4" aria-hidden="true" />
            Seguir no Instagram
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <dl
          className="animate-reveal mt-6 grid max-w-2xl grid-cols-3 border-t border-border pt-6 font-mono text-xs uppercase tracking-wider"
          style={{ animationDelay: '480ms' }}
        >
          {[
            ['Protocolo', 'OCT-IA/26'],
            ['Origem', 'Rede aberta'],
            ['Monitoramento', '24/7'],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
