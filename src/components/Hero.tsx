export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-950 pt-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(201,162,39,0.08) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(26,39,68,0.9) 0%, transparent 70%)`,
        }}
      />
      <div className="pointer-events-none absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full border border-gold-500/10" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
            Dedicated Advocacy, Proven Results
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Welcome to{' '}
            <span className="text-gold-400">Transparent Law</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/75">
            Strategic, compassionate, and powerful legal representation—protecting
            your family, your livelihood, and your future with clarity you can count
            on.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center rounded-sm bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Schedule a Consultation
            </a>
            <a
              href="#about"
              className="inline-flex items-center rounded-sm border border-cream-100/30 px-8 py-3.5 text-sm font-semibold text-cream-100 transition-colors hover:border-gold-500/50 hover:text-gold-400"
            >
              About the Firm
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="aspect-[4/5] overflow-hidden rounded-sm border border-white/10 bg-navy-800 shadow-2xl">
            <div
              className="flex h-full flex-col justify-end bg-gradient-to-t from-navy-950 via-navy-800/80 to-navy-700/40 p-8"
              role="img"
              aria-label="Law office interior"
            >
              <div className="mb-auto pt-8">
                <div className="mx-auto h-24 w-24 rounded-full border-2 border-gold-500/40 bg-navy-700/60" />
              </div>
              <p className="font-display text-2xl italic text-cream-100/90">
                &ldquo;Justice must be seen to be believed.&rdquo;
              </p>
              <p className="mt-2 text-sm text-cream-100/50">— Benjamin Disraeli</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-sm border border-gold-500/30 bg-navy-900 px-6 py-4 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-500">
              Awarded
            </p>
            <p className="font-display text-lg font-semibold text-white">
              Law Firm of the Year
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
