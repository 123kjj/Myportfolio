import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { MORE } from '../data/site'
import { Github } from './GithubIcon'
import { Reveal } from './Reveal'

/** Smaller builds from the rest of the profile: a quieter, list-like treatment. */
export function More() {
  return (
    <div id="more" className="mt-24 scroll-mt-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
        <h3 className="serif text-[clamp(1.8rem,3.4vw,2.5rem)] font-semibold leading-tight">More from my workshop</h3>
        <p className="hand text-xl text-ink-soft">smaller builds, experiments and sites</p>
      </Reveal>
      <ul className="grid md:grid-cols-2">
        {MORE.map((m, i) => (
          <li key={m.name} className={`border-b border-ink/12 ${i % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'}`}>
            <div className="py-6 flex gap-4">
              <span className="mt-1.5 w-3 h-3 rounded-full shrink-0 border border-ink/30" style={{ background: m.tint }} aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h4 className="serif text-xl font-semibold">{m.name}</h4>
                  <span className="text-sm text-ink-faint">{m.when}</span>
                </div>
                <p className="text-ink-soft mt-1">{m.body}</p>
                <p className="text-sm text-ink-faint mt-2">{m.stack}</p>
                <div className="flex gap-4 mt-3 text-sm font-semibold">
                  {m.live && (
                    <a href={m.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                      <ExternalLink size={14} aria-hidden="true" /> Visit site
                    </a>
                  )}
                  <a href={m.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                    <Github size={14} /> Code <ArrowUpRight size={13} aria-hidden="true" className="-ml-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
