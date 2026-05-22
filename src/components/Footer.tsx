import { navLinks } from '../data'

export function Footer() {
  return (
    <footer className="border-t border-navy-900/10 bg-navy-950 py-12 text-cream-100/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-gold-500/50 font-display text-sm font-semibold text-gold-500">
                TL
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Transparent Law
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              The information on this website is for general informational purposes
              only. Nothing on this site should be taken as formal legal advice for
              any individual case or situation. Contacting us through this website
              does not create an attorney-client relationship.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-white/10 pt-8 text-center text-sm">
          Copyright © {new Date().getFullYear()} Transparent Law. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
