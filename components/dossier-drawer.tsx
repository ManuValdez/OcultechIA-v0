'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Dossier } from '@/lib/site-data'

export function DossierDrawer({ dossier, onClose }: { dossier: Dossier | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (dossier && !dialog.open) dialog.showModal()
    if (!dossier && dialog.open) dialog.close()
  }, [dossier])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      aria-labelledby="dossier-title"
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-xl border-l border-border bg-card p-0 text-card-foreground open:animate-in open:slide-in-from-right"
    >
      {dossier && (
        <div className="flex h-full flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-border p-6">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">{dossier.code}</p>
              <h2 id="dossier-title" className="font-mono text-2xl font-semibold text-balance">
                {dossier.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="border border-border p-2 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              aria-label="Fechar dossiê"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex flex-1 flex-col gap-8 overflow-y-auto p-6">
            <dl className="grid grid-cols-2 gap-px border border-border bg-border font-mono text-[11px] uppercase tracking-wider">
              {[
                ['Status', dossier.status],
                ['Acesso', dossier.clearance],
                ['Registrado', dossier.logged],
                ['Ref.', dossier.id],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1 bg-card p-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="break-all text-foreground">{value}</dd>
                </div>
              ))}
            </dl>

            <section className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">// Resumo</h3>
              <p className="leading-relaxed text-pretty">{dossier.summary}</p>
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">// Tags</h3>
              <ul className="flex flex-wrap gap-2">
                {dossier.tags.map((tag) => (
                  <li key={tag} className="border border-border px-2 py-1 font-mono text-xs text-muted-foreground">
                    #{tag}
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                // Notas de investigação
              </h3>
              <ol className="flex flex-col gap-3 border-l border-primary pl-4">
                {dossier.notes.map((note, i) => (
                  <li key={note} className="flex gap-3 text-sm leading-relaxed">
                    <span className="font-mono text-primary">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-pretty">{note}</span>
                  </li>
                ))}
              </ol>
              <p className="font-mono text-xs text-muted-foreground">
                [<span className="bg-foreground text-foreground select-none">REDIGIDO REDIGIDO</span>] — conteúdo
                restrito ao arquivo central.
              </p>
            </section>
          </div>

          {dossier.url && (
            <footer className="border-t border-border p-6">
              <a
                href={dossier.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-primary px-4 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
              >
                Assistir episódio
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </footer>
          )}
        </div>
      )}
    </dialog>
  )
}
