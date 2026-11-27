import { motion } from 'motion/react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Github } from './GithubIcon'
import type { ReactNode } from 'react'
import type { Project } from '../data/projects'
import { openProject } from '../lib/route'
import { Heart, Sparkle } from './Decor'

export type Variant = 'feature' | 'wide' | 'compact'

/* ---------- small skin ornaments, each borrowed from the project's own world ---------- */

function Paperclip() {
  return (
    <svg viewBox="0 0 24 60" className="absolute -top-5 left-6 w-5 h-12 z-20 drop-shadow-sm" aria-hidden="true" fill="none">
      <path d="M8 40V12a6 6 0 0 1 12 0v32a9 9 0 0 1-18 0V18" stroke="#8C8696" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}
function Fish({ className, color }: { className?: string; color: string }) {
  return (
    <svg viewBox="0 0 40 24" className={className} aria-hidden="true">
      <path d="M4 12c6-9 20-9 26 0-6 9-20 9-26 0Z" fill={color} stroke="#282631" strokeWidth="1.2" />
      <path d="M30 12l8-6v12l-8-6Z" fill={color} stroke="#282631" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="11" cy="10.5" r="1.6" fill="#282631" />
    </svg>
  )
}
function Waves() {
  return (
    <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-5" aria-hidden="true">
      <path d="M0 12c25-12 50 12 75 0s50 12 75 0 50 12 75 0 50 12 75 0 50 12 100 0V24H0Z" fill="#6E9CCB" opacity=".35" />
    </svg>
  )
}
function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={className} aria-hidden="true">
      <path d="M5 25C5 12 13 5 26 4c0 13-8 21-21 21Z" fill="#9CBB89" stroke="#282631" strokeWidth="1.1" />
      <path d="M6 24 20 10" stroke="#282631" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

/** Frames the screenshot in the project's own material. */
function Frame({ p, children }: { p: Project; children: ReactNode }) {
  switch (p.skin) {
    case 'shelf':
      return (
        <div className="relative pb-7">
          <div className="relative bg-white p-2.5 rounded-[6px] shadow-[var(--shadow-soft)]">{children}</div>
          {/* a little wooden shelf the screenshot sits on */}
          <div aria-hidden="true" className="absolute left-[-10px] right-[-10px] bottom-3 h-4 rounded-[5px] bg-[#F6DCC4] border-[1.5px] border-ink" />
          <div aria-hidden="true" className="absolute left-[12%] bottom-[-8px] w-3.5 h-6 rounded-b-[6px] bg-[#E8A898] border-[1.5px] border-t-0 border-ink" />
          <div aria-hidden="true" className="absolute right-[12%] bottom-[-8px] w-3.5 h-6 rounded-b-[6px] bg-[#E8A898] border-[1.5px] border-t-0 border-ink" />
          <svg viewBox="0 0 40 24" className="absolute -top-3 left-6 w-11 h-7 z-10" aria-hidden="true">
            <path d="M20 12C12 2 3 3 4 9s9 6 16 3c7 3 15 3 16-3s-8-7-16 3Z" fill="#E8A898" stroke="#282631" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M20 12l-6 10M20 12l6 10" stroke="#282631" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="20" cy="12" r="2.6" fill="#F6DCC4" stroke="#282631" strokeWidth="1.3" />
          </svg>
        </div>
      )
    case 'booth':
      return (
        <div className="relative gingham p-3 sm:p-4 rounded-[10px] border border-pink-deep/30">
          <span className="tape -top-3 right-10 rotate-[5deg]" style={{ ['--tape' as string]: 'rgb(251 240 196 / .92)' }} />
          <div className="bg-white p-2 rounded-[4px] shadow-[var(--shadow-soft)]">{children}</div>
          <Heart className="absolute -bottom-3 -left-3 w-8 h-8 drop-shadow-sm" color="#D9789A" />
        </div>
      )
    case 'fortune':
      return (
        <div className="relative">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[10px] border-[6px] border-[#594234] shadow-[var(--shadow-soft)]">{children}</div>
          <span
            className="absolute -bottom-3 -right-2 grid place-items-center w-12 h-12 rounded-full bg-[#B8432F] text-[#FBF0C4] serif text-xl font-bold rotate-[-10deg] shadow-sm"
            aria-hidden="true"
          >
            吉
          </span>
        </div>
      )
    case 'journal':
      return (
        <div className="relative bg-white p-2.5 rounded-[4px] shadow-[var(--shadow-soft)] rotate-[-1.2deg]">
          <Paperclip />
          {children}
        </div>
      )
    case 'docket':
      return (
        <div className="relative pt-6">
          <span className="absolute top-0 left-4 px-4 pt-1.5 pb-3 rounded-t-[8px] bg-[#E9C9A0] text-[#5A3A22] text-xs font-semibold tracking-wide border border-[#C9A57A] border-b-0">
            Case file
          </span>
          <div className="relative bg-[#E9C9A0] p-3 rounded-[4px_10px_10px_10px] border border-[#C9A57A]">{children}</div>
        </div>
      )
    case 'ocean':
      return (
        <div className="relative overflow-hidden bg-white/60 p-2.5 pb-7 rounded-[12px] border border-blue-deep/30">
          {children}
          <Waves />
          <Fish className="absolute bottom-1.5 right-6 w-8 h-5" color="#F7A58A" />
        </div>
      )
    case 'stage':
      return (
        <div className="relative bg-white/70 p-2.5 rounded-[12px] border border-lavender-deep/30">
          {children}
          <Sparkle className="twinkle absolute -top-2 -right-2 w-6 h-6" color="#D9A93A" />
          <Sparkle className="twinkle absolute top-1/3 -left-2 w-4 h-4" color="#8B74C9" />
        </div>
      )
    case 'sprout':
      return (
        <div className="relative bg-white p-2 rounded-[8px] border border-sage-deep/25">
          {children}
          <Leaf className="absolute -top-3 -right-3 w-8 h-8" />
        </div>
      )
    case 'note':
      return (
        <div className="relative bg-[#FFE4EC] p-3 pt-5 rounded-[2px] shadow-[var(--shadow-soft)] rotate-[1.5deg]">
          <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
          {children}
        </div>
      )
  }
}

export function ProjectCard({ p, variant, extra }: { p: Project; variant: Variant; extra?: boolean }) {
  const open = () => openProject(p.slug)
  const shot = p.shots[0]
  const wide = variant === 'wide'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      className={`group relative h-full rounded-[22px] border border-ink/10 p-5 sm:p-7 ${wide ? 'lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center' : 'flex flex-col'}`}
      style={{ background: p.tint }}
      aria-labelledby={`card-${p.slug}`}
    >
      <button
        type="button"
        onClick={open}
        className={`relative block text-left cursor-pointer rounded-[14px] ${wide ? 'lg:col-span-7' : ''}`}
        aria-label={`Open the ${p.name} case study`}
      >
        <div className="transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1.5 group-hover:rotate-[-0.6deg]">
          <Frame p={p}>
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              width={1200}
              height={750}
              className={`w-full object-cover object-top ${p.skin === 'fortune' ? 'aspect-[4/3]' : variant === 'compact' ? 'aspect-[16/10]' : 'aspect-[8/5]'} rounded-[3px]`}
            />
          </Frame>
        </div>
        <span
          className="hand absolute -top-4 right-2 text-[1.4rem] px-2.5 py-0.5 bg-cream rounded-full border border-ink/10 shadow-sm rotate-[4deg] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-30"
          aria-hidden="true"
          style={{ color: p.ink }}
        >
          {p.annotation}
        </span>
      </button>

      <div className={`${wide ? 'lg:col-span-5 mt-7 lg:mt-0' : 'mt-7'} flex flex-col flex-1`}>
        <div className="flex items-center gap-2 flex-wrap text-sm">
          <span className="chip !bg-cream/80" style={{ color: p.ink }}>
            {p.categoryLabel}
          </span>
          <span className="text-ink-faint">{p.built}</span>
        </div>

        <h3 id={`card-${p.slug}`} className={`serif font-semibold leading-[1.05] mt-3 ${variant === 'compact' ? 'text-2xl' : 'text-[2rem] sm:text-[2.3rem]'}`}>
          <button type="button" onClick={open} className="text-left hover:underline decoration-2 underline-offset-4" style={{ textDecorationColor: p.ink }}>
            {p.name}
          </button>
        </h3>
        <p className="mt-2 text-ink font-medium leading-snug">{p.tagline}</p>
        {variant !== 'compact' && <p className="mt-3 text-ink-soft leading-relaxed">{p.blurb}</p>}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">
          {p.stack.slice(0, variant === 'compact' ? 3 : 5).map((s) => (
            <li key={s} className="chip !bg-cream/70 !text-[0.78rem]">
              {s}
            </li>
          ))}
          {p.stack.length > (variant === 'compact' ? 3 : 5) && (
            <li className="chip !bg-transparent !border-dashed !text-[0.78rem]">+{p.stack.length - (variant === 'compact' ? 3 : 5)} more</li>
          )}
        </ul>

        {wide && extra && p.shots.length > 1 && (
          <div className="hidden lg:flex gap-3 mt-6">
            {p.shots.slice(1).map((s) => (
              <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className="w-1/2 aspect-[8/5] object-cover object-top rounded-[8px] border border-ink/10 bg-white" />
            ))}
          </div>
        )}

        <div className="mt-auto pt-6 flex items-center gap-3 flex-wrap">
          <button type="button" onClick={open} className="btn btn-ink !py-2.5 !px-4 !text-sm">
            View project <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-paper !py-2.5 !px-4 !text-sm" aria-label={`Open ${p.name} live`}>
              <ExternalLink size={15} aria-hidden="true" /> Live
            </a>
          )}
          <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-paper !py-2.5 !px-4 !text-sm" aria-label={`${p.name} on GitHub`}>
            <Github size={16} aria-hidden="true" /> Code
          </a>
        </div>
      </div>
    </motion.article>
  )
}
