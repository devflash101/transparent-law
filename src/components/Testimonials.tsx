import { testimonials } from '../data'

export function Testimonials() {
  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500">
            Client voices
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream-100/60">
            Honest feedback from individuals we have represented through some of
            life&apos;s most challenging transitions.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.author}
              className="flex flex-col rounded-sm border border-white/10 bg-navy-900/80 p-8"
            >
              <svg
                className="h-8 w-8 text-gold-500/50"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.29l1.075 1.668c-3.104 1.611-4.768 3.942-4.768 6.622 0 1.29.496 2.388 1.447 3.248.915.83 2.101 1.248 3.519 1.248 1.978 0 3.578-1.291 3.93-3.088l-1.748-.233c-.236 1.154-1.123 1.99-2.182 1.99-1.357 0-2.459-1.102-2.459-2.459 0-1.825 1.545-3.305 3.459-3.305 1.856 0 3.305 1.449 3.305 3.305 0 .915-.366 1.748-.915 2.388z" />
              </svg>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-cream-100/80">
                {t.quote}
              </p>
              <footer className="mt-6 border-t border-white/10 pt-6">
                <cite className="not-italic">
                  <span className="block font-semibold text-white">{t.author}</span>
                  <span className="text-sm text-gold-500/80">{t.role}</span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
