import { motion } from 'motion/react'
import { Github } from './GithubIcon'
import { Arrow, Flower, Heart, Sparkle } from './Decor'
import { openProject } from '../lib/route'

const MADE = [
  { label: 'a photo booth', slug: 'sundaybooth', tint: 'var(--color-pink)' },
  { label: 'a fortune shop', slug: 'myfortune', tint: 'var(--color-butter)' },
  { label: 'a recycling game', slug: '3r-ai-lab', tint: 'var(--color-sage)' },
  { label: 'a phishing trainer', slug: 'phishcheck', tint: 'var(--color-blue)' },
  { label: 'a pumpkin courtroom', slug: 'pumpkin-court', tint: 'var(--color-peach)' },
  { label: 'a contest platform', slug: 'spotlightly', tint: 'var(--color-lavender)' },
]

const PRINTS = [
  { src: 'img/sundaybooth.webp', alt: 'Sunday Booth screenshot', rest: { x: -150, y: 30, r: -14 }, open: { x: -205, y: 10, r: -18 }, tint: '#F7DDE6' },
  { src: 'img/pumpkin.webp', alt: 'Pumpkin Supreme Court screenshot', rest: { x: 140, y: -10, r: 11 }, open: { x: 200, y: -40, r: 15 }, tint: '#FCE3D3' },
  { src: 'img/phishcheck.webp', alt: 'PhishCheck screenshot', rest: { x: 120, y: 210, r: -6 }, open: { x: 175, y: 240, r: -10 }, tint: '#DCEBFA' },
]

const ease = [0.2, 0.8, 0.2, 1] as const

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 sm:pt-36 pb-20 sm:pb-28">
      {/* soft layered shapes, kept to two */}
      <div aria-hidden="true" className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-[42%_58%_63%_37%/45%_40%_60%_55%] bg-lavender/70" />
      <div aria-hidden="true" className="absolute top-[58%] -left-32 w-[380px] h-[300px] rounded-[60%_40%_35%_65%/50%_60%_40%_50%] bg-butter/70" />

      <div className="wrap relative grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-7 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="hand text-[1.7rem] text-pink-deep -rotate-2 mb-3 inline-flex items-center gap-2"
          >
            hello, welcome in <Heart className="w-5 h-5" color="#D9789A" />
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.05 }}
            className="display text-[clamp(3.6rem,10vw,7.6rem)] text-ink"
          >
            Hi, I’m Kriti.
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.2 }}>
            <p className="serif text-[clamp(1.35rem,2.4vw,1.75rem)] leading-snug text-ink mt-6 max-w-[30ch]">
              I’m a student developer who loves turning ideas into things people can actually use.
            </p>
            <p className="text-ink-soft text-lg mt-5 max-w-[54ch]">
              Some of what I’ve made so far:{' '}
              {MADE.map((m, i) => (
                <span key={m.slug}>
                  <a
                    href={`#work-${m.slug}`}
                    onClick={(e) => {
                      e.preventDefault()
                      openProject(m.slug)
                    }}
                    className="text-ink font-medium bg-no-repeat transition-[background-size] duration-300 hover:[background-size:100%_100%]"
                    style={{
                      backgroundImage: `linear-gradient(${m.tint}, ${m.tint})`,
                      backgroundSize: '100% 38%',
                      backgroundPosition: '0 88%',
                    }}
                  >
                    {m.label}
                  </a>
                  {i < MADE.length - 2 ? ', ' : i === MADE.length - 2 ? ', and ' : '.'}
                </span>
              ))}{' '}
              I like projects where the design and the logic both have to be good, and I learn most by building the whole thing myself.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4 mt-9"
          >
            <a href="#projects" className="btn btn-ink">
              View my projects
            </a>
            <a href="https://github.com/123kjj" target="_blank" rel="noreferrer" className="btn btn-paper">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </motion.div>
        </div>

        {/* Photo collage: hover to fan the project prints out */}
        <div className="lg:col-span-5 relative h-[440px] sm:h-[500px] flex items-center justify-center">
          <motion.div
            className="group relative w-[250px] sm:w-[290px]"
            initial="hidden"
            animate="rest"
            whileHover="open"
          >
            {PRINTS.map((p, i) => (
              <motion.div
                key={p.src}
                aria-hidden="true"
                className="absolute top-8 left-1/2 -ml-[85px] w-[170px] sm:w-[190px] sm:-ml-[95px] p-2 pb-6 bg-white rounded-[3px] shadow-[var(--shadow-soft)] hidden min-[420px]:block"
                style={{ background: '#fff' }}
                variants={{
                  hidden: { opacity: 0, x: 0, y: 40, rotate: 0 },
                  rest: { opacity: 1, x: p.rest.x, y: p.rest.y, rotate: p.rest.r, transition: { delay: 0.45 + i * 0.08, type: 'spring', stiffness: 120, damping: 16 } },
                  open: { opacity: 1, x: p.open.x, y: p.open.y, rotate: p.open.r, transition: { type: 'spring', stiffness: 200, damping: 18 } },
                }}
              >
                <img src={p.src} alt="" className="w-full aspect-[8/5] object-cover object-top rounded-[2px]" loading="eager" />
                <span className="absolute bottom-1.5 left-2 w-6 h-1.5 rounded-full" style={{ background: p.tint }} />
              </motion.div>
            ))}

            <motion.figure
              className="relative z-10 bg-white p-3 pb-14 rounded-[4px] shadow-[var(--shadow-lift)]"
              variants={{
                hidden: { opacity: 0, y: 30, rotate: 6 },
                rest: { opacity: 1, y: 0, rotate: -3, transition: { duration: 0.9, ease, delay: 0.15 } },
                open: { rotate: -1, y: -6, transition: { type: 'spring', stiffness: 200, damping: 18 } },
              }}
            >
              <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" style={{ ['--tape' as string]: 'rgb(233 225 247 / .9)' }} />
              <img
                src="img/kriti.webp"
                alt="Kriti, smiling slightly and glancing to the side, in a striped zip-up sweater"
                width={800}
                height={960}
                className="w-full aspect-[5/6] object-cover rounded-[2px]"
              />
              <figcaption className="absolute bottom-3 left-0 right-0 text-center hand text-[1.65rem] text-ink">
                kriti, mid-idea
              </figcaption>
            </motion.figure>

            <div className="absolute -left-28 bottom-2 hidden xl:flex flex-col items-end text-ink-soft pointer-events-none">
              <span className="hand text-xl -rotate-6">hover me!</span>
              <Arrow className="w-14 h-8 rotate-[10deg]" />
            </div>
          </motion.div>

          <Sparkle className="drift absolute top-6 right-8 w-7 h-7" color="#D9A93A" style={{ ['--r' as string]: '8deg' }} />
          <Sparkle className="twinkle absolute bottom-16 left-6 w-4 h-4" color="#8B74C9" />
          <Flower className="drift absolute bottom-4 right-6 w-12 h-12" color="#F7DDE6" style={{ ['--r' as string]: '-10deg', animationDelay: '-2s' }} />
        </div>
      </div>
    </section>
  )
}
