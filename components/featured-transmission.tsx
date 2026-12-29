'use client'

import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { featured } from '@/lib/site-data'
import { SectionHeading } from './section-heading'

const metadata = [
  ['ID do arquivo', featured.videoId],
  ['Formato', 'Vídeo // 16:9'],
  ['Fonte', 'YouTube'],
  ['Integridade', 'Verificada'],
]

export function FeaturedTransmission() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="transmissao" aria-labelledby="transmissao-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6 md:py-28">
        <SectionHeading id="transmissao-title" eyebrow="// Última transmissão" title="Arquivo em Destaque" />

        <article className="grid border border-border bg-card lg:grid-cols-[1fr_280px]">
          <div className="relative aspect-video bg-background">
            {playing ? (
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${featured.videoId}?autoplay=1`}
                title={featured.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex items-center justify-center overflow-hidden"
                aria-label="Reproduzir transmissão em destaque"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${featured.videoId}/hqdefault.jpg`}
                  alt=""
                  className="absolute inset-0 size-full object-cover opacity-50 grayscale transition duration-500 group-hover:opacity-70 group-hover:grayscale-0"
                />
                <span className="pointer-events-none absolute inset-0 scanlines" aria-hidden="true" />
                <span className="absolute left-4 top-4 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
                  <span className="mr-2 inline-block size-2 animate-blink rounded-full bg-destructive align-middle" />
                  REC // Playback
                </span>
                <span className="relative flex size-20 items-center justify-center border border-primary bg-background/80 text-primary glow transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Play className="size-7 fill-current" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-border p-6 lg:border-l lg:border-t-0">
            <dl className="flex flex-col gap-4 font-mono text-xs uppercase tracking-wider">
              {metadata.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1 border-b border-dashed border-border pb-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-2 border border-border px-4 py-3 font-mono text-xs uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
            >
              Abrir no YouTube
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
