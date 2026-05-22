import { whyUs } from '../data'

export function WhyUs() {
  return (
    <section className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="aspect-square max-w-md overflow-hidden rounded-sm bg-navy-800 shadow-xl lg:max-w-none">
            <div
              className="flex h-full items-center justify-center bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 p-12"
              role="img"
              aria-label="Courtroom scales of justice"
            >
              <svg
                className="h-40 w-40 text-gold-500/25"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500">
              Our difference
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Why Transparent Law
            </h2>

            <ul className="mt-10 space-y-8">
              {whyUs.map((item, i) => (
                <li key={item.title} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy-900 font-display text-lg font-semibold text-gold-500">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-700">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
