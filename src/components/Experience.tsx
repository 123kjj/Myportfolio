import { ACHIEVEMENTS } from '../data/site'
import { PROJECTS } from '../data/projects'
import { openProject } from '../lib/route'
import { Scallop, Sparkle } from './Decor'
import { Reveal } from './Reveal'

// Chronological, from first commit dates.
const TIMELINE: { when: string; slug?: string; ext?: string; what: string }[] = [
  { when: 'Aug 2025', slug: 'tmt', what: 'First Python + Streamlit app, for teachers' },
  { when: 'Dec 2025', ext: 'Holiday mini-apps', what: 'Jingle Mingle, Shelfie Shenanigans and Decorate Your Shelf in plain HTML/CSS/JS' },
  { when: 'Jun – Jul 2026', slug: 'spotlightly', what: 'First full-stack app: auth, database, moderation, email' },
  { when: 'Jul 2026', ext: 'ReMade & Memory Jar', what: 'An app for the Congressional App Challenge, and a map of shared memories' },
  { when: 'Sep 2026', slug: '3rai', what: 'Recycling helper with AI image analysis' },
  { when: 'Oct 2026', slug: 'phishcheck', what: 'Built for the Future Innovators Hackathon' },
  { when: 'Oct 2026', slug: 'pumpkin-court', what: 'Game engine + rule-based language parsing' },
  { when: 'Oct – Nov 2026', slug: '3r-ai-lab', what: 'Rebuilt 3R as a rules engine, game and quiz' },
  { when: 'Nov 2026', slug: 'myfortune', what: 'Illustrated, staged web experience' },
  { when: 'Nov 2026', slug: 'sundaybooth', what: 'Camera, canvas filters and video in the browser' },
]

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="relative bg-butter/70">
      <Scallop color="var(--color-cream)" flip className="absolute top-0 left-0" />
      <div className="wrap py-24 sm:py-32">
        <Reveal>
          <h2 id="exp-title" className="display text-[clamp(2.4rem,5.5vw,4.2rem)] max-w-[16ch]">
            Experience & achievements
          </h2>
          <p className="text-ink-soft text-lg mt-5 max-w-[56ch]">
            The timeline comes straight from my commit history. The cards on the right are things I’ve done that don’t live in a repo.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-14 mt-16">
          <div className="lg:col-span-7">
            <h3 className="serif text-2xl font-semibold">How my projects grew</h3>
            <ol className="relative mt-8 ml-2 border-l-2 border-dashed border-ink/20">
              {TIMELINE.map((t) => {
                const p = t.slug ? PROJECTS.find((x) => x.slug === t.slug) : undefined
                if (!p)
                  return (
                    <li key={t.ext} className="relative pl-8 pb-8 last:pb-0">
                      <span className="absolute -left-[7px] top-2 w-3 h-3 rounded-full border-2 border-ink/50 bg-cream" aria-hidden="true" />
                      <p className="text-sm text-ink-faint font-medium">{t.when}</p>
                      <a href="#more" className="serif text-lg font-semibold text-ink-soft hover:underline underline-offset-4">{t.ext}</a>
                      <p className="text-ink-soft">{t.what}</p>
                    </li>
                  )
                return (
                  <li key={t.slug} className="relative pl-8 pb-8 last:pb-0">
                    <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-ink" style={{ background: p.tint }} aria-hidden="true" />
                    <p className="text-sm text-ink-faint font-medium">{t.when}</p>
                    <p className="mt-0.5">
                      <a
                        href={`#work-${p.slug}`}
                        onClick={(e) => {
                          e.preventDefault()
                          openProject(p.slug)
                        }}
                        className="serif text-xl font-semibold hover:underline decoration-2 underline-offset-4"
                        style={{ textDecorationColor: p.ink }}
                      >
                        {p.name}
                      </a>
                    </p>
                    <p className="text-ink-soft">{t.what}</p>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="serif text-2xl font-semibold">Recognition & activities</h3>
            <ul className="mt-8 space-y-5">
              {ACHIEVEMENTS.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.06}>
                  <div
                    className="relative rounded-[14px] border border-ink/10 p-5 bg-cream shadow-[var(--shadow-soft)]"
                    style={{ rotate: i % 2 ? '0.8deg' : '-0.8deg' }}
                  >
                    <span className="absolute left-0 top-5 bottom-5 w-1.5 rounded-r-full" style={{ background: a.tint }} aria-hidden="true" />
                    <p className="hand text-xl text-ink-soft">{a.kind}</p>
                    <h4 className="serif text-xl font-semibold leading-snug flex items-start gap-2">
                      {i === 0 && <Sparkle className="w-4 h-4 mt-1.5 shrink-0" color="#D9A93A" />}
                      {a.title}
                    </h4>
                    <p className="text-ink-soft mt-1.5 text-[0.98rem]">{a.body}</p>
                    {'project' in a && (
                      <button
                        type="button"
                        onClick={() => openProject(a.project)}
                        className="mt-3 text-sm font-semibold underline decoration-2 underline-offset-4 decoration-ink/30 hover:decoration-ink"
                      >
                        See the project
                      </button>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Scallop color="var(--color-cream)" className="absolute bottom-0 left-0 rotate-180" />
    </section>
  )
}
