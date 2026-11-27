import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function Monogram({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#F7DDE6" stroke="#282631" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="18.5" fill="none" stroke="#282631" strokeWidth="0.8" strokeDasharray="2 2.6" />
      <text x="23.5" y="30.5" textAnchor="middle" fontFamily="Fraunces Variable, Georgia, serif" fontSize="19" fontStyle="italic" fontWeight="600" fill="#282631" letterSpacing="-1">kj</text>
      <circle cx="36" cy="14" r="2.6" fill="#D9A93A" />
    </svg>
  )
}

export function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-5xl flex items-center justify-between rounded-full pl-2 pr-2 py-1.5 transition-all duration-300 ${
          scrolled ? 'bg-cream/90 backdrop-blur-md border border-line shadow-[var(--shadow-soft)]' : 'bg-transparent border border-transparent'
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5 rounded-full pr-3 group" aria-label="Kriti, back to top">
          <span className="transition-transform duration-500 group-hover:rotate-[20deg]">
            <Monogram />
          </span>
          <span className="serif text-lg font-semibold hidden sm:inline">Kriti</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className="relative block px-4 py-2 text-[0.95rem] font-medium text-ink-soft hover:text-ink transition-colors"
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-pink"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className={`relative ${active === l.id ? 'text-ink' : ''}`}>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <a href="https://github.com/123kjj" target="_blank" rel="noreferrer" className="hidden md:inline-flex btn btn-ink !py-2.5 !px-4 !text-sm !shadow-none">
          GitHub
        </a>

        <button
          type="button"
          className="md:hidden grid place-items-center w-11 h-11 rounded-full bg-white border border-line"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="md:hidden mx-auto max-w-5xl mt-2 rounded-3xl bg-cream border border-line shadow-[var(--shadow-lift)] p-3"
          >
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl serif text-xl hover:bg-pink">
                {l.label}
              </a>
            ))}
            <a href="https://github.com/123kjj" target="_blank" rel="noreferrer" className="block px-4 py-3 rounded-2xl serif text-xl hover:bg-pink">
              GitHub
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
