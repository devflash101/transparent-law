import { team } from '../data'

export function Team() {
  return (
    <section className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-500">
            Our people
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Meet Our Team
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article
              key={member.name}
              className="group text-center"
            >
              <div className="mx-auto aspect-[3/4] max-w-[220px] overflow-hidden rounded-sm bg-gradient-to-b from-navy-700 to-navy-900 shadow-lg transition-transform group-hover:-translate-y-1">
                <div className="flex h-full flex-col items-center justify-center">
                  <span className="font-display text-5xl font-semibold text-gold-500/80">
                    {member.initials}
                  </span>
                </div>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-navy-900">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-navy-700">{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
