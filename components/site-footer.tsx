import { links } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 font-mono text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
      <p>© OcultechIA — Todos os registros monitorados.</p>
      <nav aria-label="Redes sociais" className="flex gap-6 uppercase tracking-wider">
        <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
          YouTube
        </a>
        <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
          Instagram
        </a>
      </nav>
    </footer>
  )
}
