import { useState } from 'react'
import { navLinks } from '../data'

const PHONE = '+1 (936) 345-0059'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-gold-500/60 bg-navy-800 font-display text-lg font-semibold text-gold-500">
            TL
          </span>
          <span className="font-display text-xl font-semibold tracking-wide text-white sm:text-2xl">
            Transparent Law
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream-100/80 transition-colors hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${PHONE.replace(/\D/g, '')}`}
          className="hidden rounded-sm bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400 md:inline-block"
        >
          Call: {PHONE}
        </a>

        <button
          type="button"
          className="inline-flex flex-col gap-1.5 p-2 md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span className={`h-0.5 w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-white/10 bg-navy-950 px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-1 text-cream-100/90 hover:text-gold-400"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`tel:${PHONE.replace(/\D/g, '')}`}
                className="mt-2 inline-block rounded-sm bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950"
              >
                Call: {PHONE}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
