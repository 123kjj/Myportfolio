import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react'
import { Github } from './GithubIcon'
import { PROJECTS, type Project } from '../data/projects'
import { closeProject, openProject } from '../lib/route'
import { Sparkle } from './Decor'

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid md:grid-cols-12 gap-3 md:gap-10 py-10 border-t border-ink/10 first:border-t-0">
      <h3 className="md:col-span-4 serif text-2xl font-semibold leading-tight">{label}</h3>
      <div className="md:col-span-8 text-lg text-ink-soft leading-relaxed prose-col">{children}</div>
    </section>
  )
}

function Gallery({ p }: { p: Project }) {
  const [i, setI] = useState(0)
  const shot = p.shots[i]
  return (
    <figure>
      <div className="relative bg-white p-2.5 sm:p-3 rounded-[10px] shadow-[var(--shadow-lift)] border border-ink/5">
        <span className="tape -top-3 left-10 rotate-[-5deg]" style={{ ['--tape' as string]: p.tint }} />
        <AnimatePresence mode="wait">
          <motion.img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full aspect-[8/5] object-cover object-top rounded-[4px]"
          />
        </AnimatePresence>
      </div>
      <figcaption className="hand text-[1.45rem] text-ink-soft mt-4 text-center">{shot.caption}</figcaption>
      {p.shots.length > 1 && (
        <div className="mt-4 flex justify-center gap-3" role="group" aria-label="Screenshots">
          {p.shots.map((s, n) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setI(n)}
              aria-pressed={n === i}
              aria-label={`Show screenshot ${n + 1}: ${s.alt}`}
              className={`w-24 sm:w-28 rounded-[6px] overflow-hidden border-2 transition-all ${n === i ? 'border-ink -translate-y-0.5' : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              <img src={s.src} alt="" className="w-full aspect-[8/5] object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </figure>
  )
}

export function CaseStudy({ slug }: { slug: string | null }) {
  const p = slug ? PROJECTS.find((x) => x.slug === slug) : undefined
  const scroller = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!p) return
    document.body.style.overflow = 'hidden'
    scroller.current?.scrollTo({ top: 0 })
    closeBtn.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeProject()
    window.addEventListener('keydown', onKey)
    document.title = `${p.name} · Kriti`
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      document.title = 'Kriti · Student developer'
    }
  }, [p])

  const idx = p ? PROJECTS.indexOf(p) : -1
  const prev = idx >= 0 ? PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length] : undefined
  const next = idx >= 0 ? PROJECTS[(idx + 1) % PROJECTS.length] : undefined

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          key="cs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-title"
          className="fixed inset-0 z-[70] bg-cream"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div ref={scroller} className="h-full overflow-y-auto overscroll-contain">
            <div className="sticky top-0 z-10 bg-cream/90 backdrop-blur-md border-b border-ink/10">
              <div className="wrap flex items-center justify-between h-16">
                <button type="button" onClick={closeProject} className="inline-flex items-center gap-2 font-medium text-ink-soft hover:text-ink rounded-full px-2 py-1">
                  <ArrowLeft size={18} aria-hidden="true" /> All projects
                </button>
                <span className="serif font-semibold hidden sm:block truncate px-4">{p.name}</span>
                <button
                  ref={closeBtn}
                  type="button"
                  onClick={closeProject}
                  aria-label="Close case study"
                  className="grid place-items-center w-10 h-10 rounded-full bg-white border border-line hover:rotate-90 transition-transform duration-300"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <motion.div key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <header className="relative overflow-hidden" style={{ background: p.tint }}>
                <div aria-hidden="true" className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/35" />
                <div className="wrap relative pt-14 pb-28 sm:pt-20">
                  <span className="chip !bg-cream/80" style={{ color: p.ink }}>
                    {p.categoryLabel}
                  </span>
                  <h2 id="cs-title" className="display text-[clamp(2.8rem,8vw,6rem)] mt-5 max-w-[14ch]">
                    {p.name}
                  </h2>
                  <p className="serif text-[clamp(1.25rem,2.4vw,1.6rem)] leading-snug mt-5 max-w-[36ch]">{p.tagline}</p>

                  <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-px bg-ink/10 rounded-[14px] overflow-hidden border border-ink/10 max-w-3xl">
                    {[
                      ['Built', p.built],
                      ['Commits', String(p.commits)],
                      ['Type', p.categoryLabel],
                      ['Main tools', p.stack.slice(0, 2).join(', ')],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-cream/75 px-4 py-3">
                        <dt className="text-xs text-ink-faint font-medium">{k}</dt>
                        <dd className="font-semibold text-ink mt-0.5">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex flex-wrap gap-3 mt-8">
                    <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-ink">
                      <Github size={18} aria-hidden="true" /> View the code
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-paper">
                        <ExternalLink size={18} aria-hidden="true" /> Visit live site
                      </a>
                    )}
                  </div>
                </div>
              </header>

              <div className="wrap -mt-16 relative">
                <div className="max-w-4xl mx-auto">
                  <Gallery key={p.slug} p={p} />
                </div>
              </div>

              <div className="wrap mt-10 pb-10">
                <div className="max-w-5xl mx-auto">
                  <Block label="Overview">
                    <p>{p.overview}</p>
                  </Block>
                  <Block label="The idea">
                    <p>{p.problem}</p>
                  </Block>
                  <Block label="What I built">
                    <p>{p.built_what}</p>
                  </Block>
                  <Block label="Key features">
                    <ul className="space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <Sparkle className="w-3.5 h-3.5 mt-[0.45em] shrink-0" color={p.ink} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block label="Technology used">
                    <ul className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li key={s} className="chip !text-[0.9rem] !py-1.5" style={{ background: p.tint }}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </Block>
                  <Block label="Design & development decisions">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {p.decisions.map((d) => (
                        <div key={d.title} className="bg-white rounded-[14px] border border-line p-5">
                          <h4 className="serif text-lg font-semibold text-ink">{d.title}</h4>
                          <p className="text-[0.98rem] mt-2">{d.body}</p>
                        </div>
                      ))}
                    </div>
                  </Block>
                  <Block label="Challenges & solutions">
                    <div className="space-y-6">
                      {p.challenges.map((c) => (
                        <div key={c.title} className="pl-5 border-l-[3px]" style={{ borderColor: p.ink }}>
                          <h4 className="serif text-lg font-semibold text-ink">{c.title}</h4>
                          <p className="mt-1">{c.body}</p>
                        </div>
                      ))}
                    </div>
                  </Block>
                  <Block label="Links">
                    <ul className="space-y-2">
                      <li>
                        <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink font-medium underline decoration-2 underline-offset-4" style={{ textDecorationColor: p.ink }}>
                          <Github size={17} aria-hidden="true" /> {p.repo.replace('https://', '')}
                        </a>
                      </li>
                      {p.demo ? (
                        <li>
                          <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink font-medium underline decoration-2 underline-offset-4">
                            <ExternalLink size={17} aria-hidden="true" /> Live site
                          </a>
                        </li>
                      ) : (
                        <li className="text-[0.95rem]">The README has setup steps if you want to run it yourself.</li>
                      )}
                    </ul>
                  </Block>
                </div>
              </div>

              {prev && next && (
                <nav aria-label="More projects" className="border-t border-ink/10 bg-paper">
                  <div className="wrap grid sm:grid-cols-2 gap-4 py-10">
                    <button type="button" onClick={() => openProject(prev.slug)} className="group text-left rounded-[18px] p-6 border border-ink/10 hover:-translate-y-0.5 transition-transform" style={{ background: prev.tint }}>
                      <span className="text-sm text-ink-soft inline-flex items-center gap-1.5">
                        <ArrowLeft size={15} aria-hidden="true" /> Previous
                      </span>
                      <span className="block serif text-2xl font-semibold mt-1">{prev.name}</span>
                    </button>
                    <button type="button" onClick={() => openProject(next.slug)} className="group text-right rounded-[18px] p-6 border border-ink/10 hover:-translate-y-0.5 transition-transform" style={{ background: next.tint }}>
                      <span className="text-sm text-ink-soft inline-flex items-center gap-1.5">
                        Next <ArrowRight size={15} aria-hidden="true" />
                      </span>
                      <span className="block serif text-2xl font-semibold mt-1">{next.name}</span>
                    </button>
                  </div>
                </nav>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
