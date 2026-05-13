import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navItems, profile } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-300/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between" aria-label="Navegación principal">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Ir al inicio">
          <span className="grid size-9 place-items-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-sm font-bold text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.18)]">
            JH
          </span>
          <span className="hidden text-sm font-medium text-slate-200 sm:block">Jonathan Higes</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300/60"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir GitHub de Jonathan Higes Baragoitia"
            className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300/60"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir LinkedIn de Jonathan Higes Baragoitia"
            className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-violet-300/40 hover:text-violet-200 focus:outline-none focus:ring-2 focus:ring-violet-300/60"
          >
            <LinkedInIcon size={18} />
          </a>
        </div>

        <button
          type="button"
          className="rounded-xl border border-white/10 p-2 text-slate-200 lg:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="section-shell pb-4 lg:hidden">
          <div className="glass-card rounded-2xl p-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
