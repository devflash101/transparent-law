export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-cream-50 py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-navy-900/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            We Help Solve Your Legal Issues
          </h2>
          <p className="mt-4 text-navy-700">
            Let&apos;s discuss your situation. Contact Transparent Law today to
            schedule a confidential consultation with our legal team.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl rounded-sm border border-navy-900/10 bg-white p-8 shadow-lg sm:p-10">
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault()
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-navy-900">First name</span>
                <input
                  type="text"
                  name="firstName"
                  required
                  className="mt-1.5 w-full rounded-sm border border-navy-900/15 px-4 py-2.5 text-navy-900 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-navy-900">Last name</span>
                <input
                  type="text"
                  name="lastName"
                  required
                  className="mt-1.5 w-full rounded-sm border border-navy-900/15 px-4 py-2.5 text-navy-900 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-navy-900">Email</span>
              <input
                type="email"
                name="email"
                required
                className="mt-1.5 w-full rounded-sm border border-navy-900/15 px-4 py-2.5 text-navy-900 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-navy-900">Phone</span>
              <input
                type="tel"
                name="phone"
                className="mt-1.5 w-full rounded-sm border border-navy-900/15 px-4 py-2.5 text-navy-900 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-navy-900">How can we help?</span>
              <textarea
                name="message"
                rows={4}
                required
                className="mt-1.5 w-full resize-y rounded-sm border border-navy-900/15 px-4 py-2.5 text-navy-900 outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-sm bg-navy-900 py-3.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-navy-800"
            >
              Contact Us
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-navy-700">
            Or call us at{' '}
            <a
              href="tel:19363450059"
              className="font-semibold text-gold-500 hover:text-gold-400"
            >
              +1 (936) 345-0059
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
