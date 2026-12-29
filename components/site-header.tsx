const navItems = [
  { href: '#transmissao', label: 'Transmissão' },
  { href: '#dossies', label: 'Dossiês' },
  { href: '#manifesto', label: 'Manifesto' },
]

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#topo" className="flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.25em]">
          <span aria-hidden="true" className="size-2 bg-primary" />
          <span>
            OCULTECH<span className="text-primary">IA</span>
          </span>
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#inscrever"
            className="ml-2 border border-primary px-3 py-2 text-primary transition-[color,background-color,box-shadow] hover:bg-primary hover:text-primary-foreground hover:glow"
          >
            Inscrever-se
          </a>
        </nav>
      </div>
    </header>
  )
}
