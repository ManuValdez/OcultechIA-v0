'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { systemLog } from '@/lib/site-data'

export function SystemLog() {
  const [copied, setCopied] = useState(false)

  async function copyLog() {
    try {
      await navigator.clipboard.writeText(`"${systemLog.quote}"\n\n${systemLog.manifesto}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6 md:py-28">
        <h2 id="manifesto-title" className="sr-only">
          Manifesto
        </h2>
        <div className="overflow-hidden border border-border bg-card">
          <div className="flex items-center justify-between gap-4 border-b border-border bg-secondary px-4 py-2">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-destructive" />
                <span className="size-2.5 rounded-full bg-primary" />
                <span className="size-2.5 rounded-full bg-muted-foreground" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">~/ocultechia/log_sistema.txt</span>
            </div>
            <button
              type="button"
              onClick={copyLog}
              className="inline-flex items-center gap-2 border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Copiado' : 'Copiar log'}</span>
            </button>
          </div>

          <div className="relative flex flex-col gap-6 p-6 font-mono md:p-10">
            <span className="pointer-events-none absolute inset-0 scanlines" aria-hidden="true" />
            <p className="text-xs text-muted-foreground">$ cat log_sistema.txt</p>
            <blockquote className="text-xl leading-relaxed text-primary text-pretty md:text-3xl md:leading-snug">
              <span className="text-muted-foreground">&gt; </span>
              {`"${systemLog.quote}"`}
            </blockquote>
            <p className="max-w-3xl leading-relaxed text-foreground text-pretty">
              <span className="text-muted-foreground">&gt; </span>
              {systemLog.manifesto}
            </p>
            <p className="text-sm text-muted-foreground">
              $ <span aria-hidden="true" className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-primary glow" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
