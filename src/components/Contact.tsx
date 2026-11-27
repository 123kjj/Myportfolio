import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, Mail } from 'lucide-react'
import { Github } from './GithubIcon'
import { SITE } from '../data/site'
import { Flower, Heart, Sparkle } from './Decor'
import { Monogram } from './Nav'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-pink overflow-hidden">
      <Flower className="drift absolute top-16 right-[8%] w-16 h-16 hidden sm:block" color="#FBF0C4" style={{ ['--r' as string]: '12deg' }} />
      <Sparkle className="twinkle absolute bottom-24 left-[7%] w-6 h-6" color="#8B74C9" />
      <div className="wrap py-28 sm:py-36 text-center">
        <p className="hand text-2xl text-pink-deep -rotate-2">say hi</p>
        <h2 id="contact-title" className="display text-[clamp(2.8rem,8vw,6.2rem)] mt-2 max-w-[13ch] mx-auto">
          Have something in mind?
        </h2>
        <p className="text-ink-soft text-lg mt-6 max-w-[52ch] mx-auto">
          I’m always interested in building something new, exploring ideas, and connecting with other people who love creating things.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="btn btn-ink">
              <Mail size={18} aria-hidden="true" /> {SITE.email}
            </a>
          )}
          <a href={SITE.github} target="_blank" rel="noreferrer" className={`btn ${SITE.email ? 'btn-paper' : 'btn-ink'}`}>
            <Github size={18} aria-hidden="true" /> Find me on GitHub
          </a>
          {SITE.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="btn btn-paper">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="wrap py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <Monogram size={34} />
          <p className="text-sm">
            Designed and built by Kriti, with a lot of pastel <Heart className="inline w-3.5 h-3.5 -mt-0.5" color="#F7DDE6" />
          </p>
        </div>
        <p className="text-sm text-cream/60">React, TypeScript, Tailwind CSS and Motion</p>
      </div>
    </footer>
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.8 }}
          whileHover={{ y: -3, rotate: -8 }}
          className="fixed bottom-5 right-5 z-40 grid place-items-center w-12 h-12 rounded-full bg-cream border-[1.5px] border-ink shadow-[0_4px_0_-1px_#282631]"
        >
          <ArrowUp size={20} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
