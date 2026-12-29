'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { categories, dossiers, type Dossier, type DossierCategory } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'
import { DossierDrawer } from './dossier-drawer'

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function DossierArchive() {
  const [filter, setFilter] = useState<'all' | DossierCategory>('all')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<Dossier | null>(null)

  const results = useMemo(() => {
    const q = normalize(query.trim())
    return dossiers.filter((d) => {
      if (filter !== 'all' && d.category !== filter) return false
      if (!q) return true
      return normalize([d.title, d.code, d.excerpt, ...d.tags].join(' ')).includes(q)
    })
  }, [filter, query])

  return (
    <section id="dossies" aria-labelledby="dossies-title" className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 md:px-6 md:py-28">
        <SectionHeading id="dossies-title" eyebrow="// Arquivos desclassificados" title="Dossiês & Episódios" />

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filtrar dossiês" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={cn(
                  'border px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors',
                  filter === c.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground',
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 border border-border bg-card px-3 focus-within:border-primary md:w-80">
            <Search className="size-4 text-muted-foreground" aria-hidden="true" />
            <span className="sr-only">Buscar nos arquivos</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="grep -i ‘anomalia’..."
              className="h-10 w-full bg-transparent font-mono text-sm placeholder:text-muted-foreground focus:outline-none"
            />
          </label>
        </div>

        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground" aria-live="polite">
          {`> ${results.length} registro${results.length === 1 ? '' : 's'} encontrado${results.length === 1 ? '' : 's'}`}
        </p>

        {results.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-3">
            {results.map((d) => (
              <li key={d.id} className="flex">
                <article className="group flex w-full flex-col gap-6 border border-border bg-card p-6 transition-colors hover:border-muted-foreground hover:bg-secondary">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-primary">{d.code}</span>
                    <span className="text-muted-foreground">{d.clearance}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3">
                    <h3 className="font-mono text-xl font-semibold text-balance">{d.title}</h3>
                    <p className="leading-relaxed text-muted-foreground text-pretty">{d.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-dashed border-border pt-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {d.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActive(d)}
                      className="font-mono text-sm text-foreground transition-colors hover:text-primary"
                    >
                      Abrir registro <span aria-hidden="true">→</span>
                      <span className="sr-only">: {d.title}</span>
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-dashed border-border p-10 text-center font-mono text-sm text-muted-foreground">
            ERRO 404 // Nenhum registro corresponde à busca.
          </div>
        )}
      </div>

      <DossierDrawer dossier={active} onClose={() => setActive(null)} />
    </section>
  )
}
