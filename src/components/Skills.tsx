import { LANGUAGES, SKILLS } from '../data/site'
import { Reveal } from './Reveal'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <h2 id="skills-title" className="display text-[clamp(2.4rem,5.5vw,4.2rem)]">
              What I work with
            </h2>
            <p className="text-ink-soft text-lg mt-5 max-w-[48ch]">
              Only things I’ve actually used. Each one says where, so you can go check.
            </p>
          </div>

          <figure className="lg:col-span-6">
            <div className="flex h-4 rounded-full overflow-hidden border border-ink/15" role="img" aria-label={LANGUAGES.map((l) => `${l.name} ${l.share}%`).join(', ')}>
              {LANGUAGES.map((l) => (
                <span key={l.name} style={{ width: `${Math.max(l.share, 0.8)}%`, background: l.color }} />
              ))}
            </div>
            <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
              {LANGUAGES.map((l) => (
                <span key={l.name} className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} aria-hidden="true" />
                  {l.name} <span className="text-ink-faint">{l.share < 1 ? '<1' : l.share.toFixed(0)}%</span>
                </span>
              ))}
            </figcaption>
            <p className="text-xs text-ink-faint mt-2">Share of source code across my 8 featured repos, measured from the files.</p>
          </figure>
        </Reveal>

        <div className="mt-16 columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {SKILLS.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 0.05} className="break-inside-avoid mb-6">
              <div className="rounded-[18px] border border-ink/10 overflow-hidden bg-cream">
                <div className="px-5 pt-5 pb-4 flex items-baseline justify-between gap-3" style={{ background: g.tint }}>
                  <h3 className="serif text-2xl font-semibold">{g.group}</h3>
                  <span className="hand text-lg text-ink-soft text-right">{g.note}</span>
                </div>
                <ul className="divide-y divide-ink/8 px-5">
                  {g.items.map((s) => (
                    <li key={s.name} className="py-3">
                      <span className="font-semibold text-ink">{s.name}</span>
                      <span className="block text-sm text-ink-faint">{s.where}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
