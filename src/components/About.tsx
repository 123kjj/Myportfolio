import { Gamepad2, Leaf, NotebookPen, Palette, ShieldCheck } from 'lucide-react'
import { Scallop, Sparkle, Squiggle } from './Decor'
import { Reveal } from './Reveal'
import { openProject } from '../lib/route'

const ENJOY = [
  {
    icon: Palette,
    title: 'Creative applications',
    body: 'Web apps with a strong mood, where the look is part of how it works.',
    projects: [['Decorate Your Shelf', 'decorate-your-shelf'], ['Sunday Booth', 'sundaybooth'], ['Fortune Shop', 'myfortune'], ['Spotlightly', 'spotlightly']],
    tint: 'var(--color-pink)',
    rot: '-1.5deg',
  },
  {
    icon: Leaf,
    title: 'Environmental tech',
    body: 'Helping people make a better choice about what they throw away.',
    projects: [['3R-AI Lab', '3r-ai-lab'], ['3R AI', '3rai']],
    tint: 'var(--color-sage)',
    rot: '1deg',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    body: 'Teaching people to spot the tricks, without scaring them.',
    projects: [['PhishCheck', 'phishcheck']],
    tint: 'var(--color-blue)',
    rot: '-0.5deg',
  },
  {
    icon: Gamepad2,
    title: 'Interactive experiences',
    body: 'Games and rituals where what you do actually changes what happens.',
    projects: [['Pumpkin Court', 'pumpkin-court'], ['Sort Rush', '3r-ai-lab']],
    tint: 'var(--color-peach)',
    rot: '1.5deg',
  },
  {
    icon: NotebookPen,
    title: 'Productivity tools',
    body: 'Small helpers that save someone a few minutes every day.',
    projects: [['Teacher Manage Tasks', 'tmt']],
    tint: 'var(--color-butter)',
    rot: '-1deg',
  },
] as const

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-lavender/60">
      <Scallop color="var(--color-cream)" flip className="absolute top-0 left-0" />
      <div className="wrap py-24 sm:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="about-title" className="display text-[clamp(2.4rem,5vw,4rem)]">
              A bit about me
            </h2>
            <Squiggle className="w-32 mt-4 text-lavender-deep" />
            <blockquote className="serif italic text-[1.6rem] leading-snug mt-10 text-ink max-w-[22ch] relative">
              <Sparkle className="absolute -left-7 -top-2 w-5 h-5" color="#D9A93A" />
              I learn the most when I build the whole thing, from the idea to the last tiny detail.
            </blockquote>
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-5 text-lg text-ink-soft prose-col" delay={0.08}>
            <p>
              I’m a student who’s really into computer science, mostly because I like the moment an idea stops being an idea and turns into
              something you can click on. My earliest project on GitHub is a Python app that helps teachers calculate grades and pick students.
              Since then I’ve moved into React, TypeScript and Next.js, and the projects have gotten bigger (and a bit stranger).
            </p>
            <p>
              I don’t stick to one kind of thing. I’ve built a contest platform with real accounts and moderation, a courtroom game that reads
              what you type, a phishing trainer for a hackathon, and two versions of a recycling app. Outside of GitHub I’ve explored robotics
              and student-led tech projects too.
            </p>
            <p>
              Looking back across my repos, a few habits keep showing up. I keep people’s data in their browser when I can. I’d rather show a
              sourced number than a made-up one. And I spend way too long on small details, like synthesizing a printer sound instead of using an
              audio file.
            </p>
          </Reveal>
        </div>

        <div className="mt-20">
          <div className="flex items-end gap-4 flex-wrap">
            <h3 className="serif text-3xl font-medium">What I enjoy building</h3>
            <span className="hand text-xl text-ink-soft pb-0.5">(with receipts)</span>
          </div>
          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ENJOY.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 0.05}>
                <div
                  className="h-full bg-cream rounded-[14px] border border-line p-5 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0"
                  style={{ rotate: e.rot }}
                >
                  <span className="grid place-items-center w-11 h-11 rounded-full border border-ink/15" style={{ background: e.tint }}>
                    <e.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h4 className="serif text-xl font-semibold mt-4 leading-tight">{e.title}</h4>
                  <p className="text-[0.95rem] text-ink-soft mt-2 leading-relaxed">{e.body}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.projects.map(([label, slug]) => (
                      <a
                        key={label}
                        href={`#work-${slug}`}
                        onClick={(ev) => {
                          ev.preventDefault()
                          openProject(slug)
                        }}
                        className="chip hover:bg-white hover:text-ink transition-colors"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <Scallop color="var(--color-cream)" className="absolute bottom-0 left-0 rotate-180" />
    </section>
  )
}
