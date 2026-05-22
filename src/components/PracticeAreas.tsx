import type { ReactNode } from 'react'
import { practiceAreas } from '../data'

const icons: Record<string, ReactNode> = {
  scale: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v18M8 7h8M6 11l6 4 6-4"
    />
  ),
  briefcase: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2m-10 4h12v8a2 2 0 01-2 2H8a2 2 0 01-2-2v-8z"
    />
  ),
  shield: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3l8 4v6c0 5-3.5 8-8 8s-8-3-8-8V7l8-4z"
    />
  ),
  heart: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10z"
    />
  ),
}

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="bg-navy-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500">
            What we do
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Our Practice Areas
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {practiceAreas.map((area) => (
            <article
              key={area.title}
              className="group flex flex-col rounded-sm border border-white/10 bg-navy-800/50 p-6 transition-colors hover:border-gold-500/40 hover:bg-navy-800"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm border border-gold-500/30 bg-navy-950 text-gold-500">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden
                >
                  {icons[area.icon]}
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{area.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-100/65">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
