import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { CATEGORIES, PROJECTS, type Category } from '../data/projects'
import { ProjectCard, type Variant } from './ProjectCard'
import { Reveal } from './Reveal'
import { More } from './More'

// Layout for the full gallery: deliberately uneven, like a pinboard.
const LAYOUT: Record<string, { span: string; variant: Variant; extra?: boolean }> = {
  'decorate-your-shelf': { span: 'lg:col-span-12', variant: 'wide', extra: true },
  sundaybooth: { span: 'lg:col-span-7', variant: 'feature' },
  myfortune: { span: 'lg:col-span-5', variant: 'feature' },
  '3r-ai-lab': { span: 'lg:col-span-12', variant: 'wide', extra: true },
  'pumpkin-court': { span: 'lg:col-span-5', variant: 'feature' },
  phishcheck: { span: 'lg:col-span-7', variant: 'feature' },
  spotlightly: { span: 'lg:col-span-12', variant: 'wide', extra: true },
  '3rai': { span: 'lg:col-span-6', variant: 'compact' },
  tmt: { span: 'lg:col-span-6', variant: 'compact' },
}

export function Projects() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROJECTS.length }
    PROJECTS.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])
  const shown = PROJECTS.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 id="projects-title" className="display text-[clamp(2.6rem,6.5vw,5rem)]">
              Things I’ve built
            </h2>
            <p className="text-ink-soft text-lg mt-5 max-w-[50ch]">
              Nine featured projects, and none of them look alike. Each card is dressed in its project’s own style. Open one for the full story: the
              idea, the decisions, and what was hard.
            </p>
          </div>
          <p className="lg:col-span-5 hand text-2xl text-ink-soft lg:text-right rotate-[-2deg]">
            every screenshot is the real app,
            <br className="hidden lg:block" /> running locally ✿
          </p>
        </Reveal>

        <div role="group" aria-label="Filter projects by category" className="mt-12 flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => counts[c.id]).map((c) => {
            const on = filter === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c.id)}
                className={`relative px-4 py-2 rounded-full text-[0.93rem] font-medium border transition-colors ${
                  on ? 'text-cream border-ink' : 'text-ink-soft border-line bg-white/70 hover:border-ink/40 hover:text-ink'
                }`}
              >
                {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">
                  {c.label} <span className={on ? 'text-cream/70' : 'text-ink-faint'}>{counts[c.id]}</span>
                </span>
              </button>
            )
          })}
        </div>

        <LayoutGroup>
          <motion.div layout className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => {
                const l = LAYOUT[p.slug]
                // when filtered, keep it simple: pairs side by side, singles go wide
                const span = filter === 'all' ? l.span : shown.length === 1 ? 'lg:col-span-12' : 'lg:col-span-6'
                const variant: Variant = filter === 'all' ? l.variant : shown.length === 1 ? 'wide' : 'feature'
                return (
                  <motion.div layout key={p.slug} className={span}>
                    <ProjectCard p={p} variant={variant} extra={filter === 'all' ? l.extra : shown.length === 1} />
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        <More />
      </div>
    </section>
  )
}
