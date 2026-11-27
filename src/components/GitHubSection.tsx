import { useEffect, useState } from 'react'
import { ArrowUpRight, GitCommitHorizontal, Star } from 'lucide-react'
import { Github } from './GithubIcon'
import { PROJECTS } from '../data/projects'
import { SITE } from '../data/site'
import { Scallop } from './Decor'
import { Reveal } from './Reveal'

type Repo = { name: string; description: string | null; language: string | null; pushed_at: string; stargazers_count: number; html_url: string; fork: boolean }

// Snapshot checked by hand in Nov 2026, used if the live API can't be reached.
const SNAPSHOT: { name: string; language: string; last: string; url: string; commits?: number }[] = [
  { name: 'SundayBooth', language: 'TypeScript', last: '2026-11-26', url: 'https://github.com/123kjj/SundayBooth', commits: 2 },
  { name: 'Myfortune', language: 'JavaScript', last: '2026-11-24', url: 'https://github.com/123kjj/Myfortune', commits: 4 },
  { name: '3r-ai-lab', language: 'TypeScript', last: '2026-11-06', url: 'https://github.com/123kjj/3r-ai-lab', commits: 12 },
  { name: 'Pumpkin_Court', language: 'TypeScript', last: '2026-10-23', url: 'https://github.com/123kjj/Pumpkin_Court', commits: 5 },
  { name: 'PhishCheck', language: 'JavaScript', last: '2026-10-04', url: 'https://github.com/123kjj/PhishCheck', commits: 4 },
  { name: '3rAI', language: 'TypeScript', last: '2026-09-20', url: 'https://github.com/123kjj/3rAI', commits: 6 },
  { name: 'kriticaltechnolabs', language: 'HTML', last: '2026-09-11', url: 'https://github.com/123kjj/kriticaltechnolabs' },
  { name: 'Odoraa', language: 'HTML', last: '2026-08-20', url: 'https://github.com/123kjj/Odoraa' },
  { name: 'memory-jar', language: '', last: '2026-07-24', url: 'https://github.com/123kjj/memory-jar' },
  { name: 'remade', language: '', last: '2026-07-23', url: 'https://github.com/123kjj/remade' },
  { name: 'Spotlightly', language: 'TypeScript', last: '2026-07-11', url: 'https://github.com/123kjj/Spotlightly', commits: 39 },
  { name: 'Study-Sprouts', language: '', last: '2026-03-09', url: 'https://github.com/123kjj/Study-Sprouts' },
  { name: 'My_portfolio', language: 'HTML', last: '2026-02-18', url: 'https://github.com/123kjj/My_portfolio' },
  { name: 'html-css-js-portfolio', language: '', last: '2026-02-15', url: 'https://github.com/123kjj/html-css-js-portfolio' },
  { name: 'Christmas_Card', language: 'JavaScript', last: '2025-12-20', url: 'https://github.com/123kjj/Christmas_Card' },
  { name: 'JingleMingle', language: 'HTML', last: '2025-12-20', url: 'https://github.com/123kjj/JingleMingle' },
  { name: 'Deck-My-Shelf.123', language: 'JavaScript', last: '2025-12-19', url: 'https://github.com/123kjj/Deck-My-Shelf.123' },
  { name: 'Deck-My-Shelf', language: 'JavaScript', last: '2025-12-15', url: 'https://github.com/123kjj/Deck-My-Shelf' },
  { name: 'Toyshelfapp', language: 'JavaScript', last: '2025-12-06', url: 'https://github.com/123kjj/Toyshelfapp' },
  { name: 'Decor_My_christmas', language: 'JavaScript', last: '2025-12-06', url: 'https://github.com/123kjj/Decor_My_christmas' },
  { name: 'Personalchristmas', language: '', last: '2025-12-06', url: 'https://github.com/123kjj/Personalchristmas' },
  { name: 'Decor_My_Shelf', language: 'JavaScript', last: '2025-12-06', url: 'https://github.com/123kjj/Decor_My_Shelf' },
  { name: 'Teachers-Manage-Tasks-TMT-', language: 'Python', last: '2025-08-11', url: 'https://github.com/123kjj/Teachers-Manage-Tasks-TMT-', commits: 38 },
  { name: 'TMT', language: '', last: '2025-08-09', url: 'https://github.com/123kjj/TMT' },
]

const LANG_COLOR: Record<string, string> = { TypeScript: '#8B74C9', JavaScript: '#D9A93A', Python: '#6E9CCB', CSS: '#D9789A', HTML: '#5F8A58' }

const fmt = (iso: string) => new Date(iso + (iso.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export function GitHubSection() {
  const [live, setLive] = useState<Repo[] | null>(null)
  const [state, setState] = useState<'loading' | 'live' | 'snapshot'>('loading')
  const [all, setAll] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    const t = setTimeout(() => ctrl.abort(), 6000)
    fetch(`https://api.github.com/users/${SITE.githubUser}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Repo[]) => {
        const own = data.filter((r) => !r.fork)
        if (!own.length) throw new Error('empty')
        setLive(own)
        setState('live')
      })
      .catch(() => setState('snapshot'))
      .finally(() => clearTimeout(t))
    return () => ctrl.abort()
  }, [])

  const featured = new Set(PROJECTS.map((p) => p.repo.split('/').pop()!.toLowerCase()))
  const rows =
    state === 'live' && live
      ? live.map((r) => ({ name: r.name, language: r.language ?? '', last: r.pushed_at, url: r.html_url, stars: r.stargazers_count, desc: r.description }))
      : SNAPSHOT.map((r) => ({ ...r, stars: undefined as number | undefined, desc: null as string | null }))

  return (
    <section id="github" aria-labelledby="gh-title" className="relative bg-sage/80">
      <Scallop color="var(--color-cream)" flip className="absolute top-0 left-0" />
      <div className="wrap py-24 sm:py-28 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <h2 id="gh-title" className="display text-[clamp(2.4rem,5vw,3.8rem)]">
            Straight from GitHub
          </h2>
          <p className="text-ink-soft text-lg mt-5">Everything here is public. Read the code, check the commits, see what I’m working on lately.</p>
          <a href={SITE.github} target="_blank" rel="noreferrer" className="btn btn-ink mt-8">
            <Github size={18} aria-hidden="true" /> github.com/{SITE.githubUser}
          </a>
          <p className="text-sm text-ink-faint mt-6" aria-live="polite">
            {state === 'loading' && 'Checking GitHub for the latest…'}
            {state === 'live' && 'Live from the GitHub API.'}
            {state === 'snapshot' && 'Saved snapshot from Nov 2026. The full, current list is on my profile.'}
          </p>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={0.06}>
          <ul className="bg-cream rounded-[18px] border border-ink/10 divide-y divide-ink/10 overflow-hidden">
            {(all ? rows : rows.slice(0, 8)).map((r) => (
              <li key={r.name}>
                <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 px-5 py-4 hover:bg-white transition-colors">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: LANG_COLOR[r.language] ?? '#C8C2CC' }} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="font-semibold text-ink break-all">{r.name}</span>
                    {featured.has(r.name.toLowerCase()) && <span className="hand text-lg text-sage-deep ml-2">featured</span>}
                    <span className="block text-sm text-ink-faint">
                      {r.language || 'No language detected'} <span aria-hidden="true">/</span> updated {fmt(r.last)}
                    </span>
                  </span>
                  {'commits' in r && typeof (r as { commits?: number }).commits === 'number' && (
                    <span className="hidden sm:inline-flex items-center gap-1 text-sm text-ink-soft">
                      <GitCommitHorizontal size={15} aria-hidden="true" /> {(r as { commits?: number }).commits}
                    </span>
                  )}
                  {typeof r.stars === 'number' && r.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-sm text-ink-soft">
                      <Star size={14} aria-hidden="true" /> {r.stars}
                    </span>
                  )}
                  <ArrowUpRight size={18} className="text-ink-faint group-hover:text-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {rows.length > 8 && (
            <button type="button" onClick={() => setAll((a) => !a)} aria-expanded={all} className="btn btn-paper !text-sm mt-5">
              {all ? 'Show fewer' : `Show all ${rows.length} repositories`}
            </button>
          )}
        </Reveal>
      </div>
      <Scallop color="var(--color-pink)" className="absolute bottom-0 left-0 rotate-180" />
    </section>
  )
}
