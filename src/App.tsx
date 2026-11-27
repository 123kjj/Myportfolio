import { MotionConfig } from 'motion/react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { GitHubSection } from './components/GitHubSection'
import { BackToTop, Contact, Footer } from './components/Contact'
import { CaseStudy } from './components/CaseStudy'
import { useProjectRoute } from './lib/route'

export default function App() {
  const slug = useProjectRoute()
  return (
    <MotionConfig reducedMotion="user">
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] btn btn-ink">
        Skip to projects
      </a>
      <div aria-hidden={slug ? true : undefined} inert={slug ? true : undefined}>
        <Nav />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <GitHubSection />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
      <CaseStudy slug={slug} />
    </MotionConfig>
  )
}
