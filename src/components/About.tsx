import { stats } from '../data'

export function About() {
  return (
    <section id="about" className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500">
              About the firm
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Awarded Law Firm of the Year
            </h2>
            <p className="mt-6 leading-relaxed text-navy-700">
              When your family, your career, or your freedom is on the line, you need
              more than standard legal advice—you need a dedicated ally. At
              Transparent Law, we combine sharp expertise with a results-driven
              approach to guide you through life&apos;s most challenging moments.
            </p>
            <p className="mt-4 leading-relaxed text-navy-700">
              We understand what is at stake, and we deliver the clear insights,
              fierce advocacy, and strategic solutions you need to move forward with
              absolute confidence.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex rounded-sm bg-navy-900 px-7 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-navy-800"
            >
              Tell Us Your Case
            </a>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-sm bg-navy-800 shadow-xl">
              <div
                className="flex h-full items-center justify-center bg-gradient-to-br from-navy-800 to-navy-700"
                role="img"
                aria-label="Legal professionals in consultation"
              >
                <svg
                  className="h-32 w-32 text-gold-500/30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={0.75}
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-8 border-t border-navy-900/10 pt-16 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dt className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm font-medium text-navy-700">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
