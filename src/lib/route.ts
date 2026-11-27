import { useEffect, useState } from 'react'

// Tiny hash router for case-study pages: #work-<slug>
const PREFIX = '#work-'
let lastScroll = 0

export function openProject(slug: string) {
  lastScroll = window.scrollY
  window.location.hash = `work-${slug}`
}

export function closeProject() {
  if (window.location.hash.startsWith(PREFIX)) {
    history.pushState(null, '', window.location.pathname + window.location.search + '#projects')
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    requestAnimationFrame(() => window.scrollTo({ top: lastScroll || document.getElementById('projects')?.offsetTop || 0, behavior: 'instant' as ScrollBehavior }))
  }
}

export function useProjectRoute() {
  const read = () => (window.location.hash.startsWith(PREFIX) ? decodeURIComponent(window.location.hash.slice(PREFIX.length)) : null)
  const [slug, setSlug] = useState<string | null>(read)
  useEffect(() => {
    const on = () => setSlug(read())
    window.addEventListener('hashchange', on)
    window.addEventListener('popstate', on)
    return () => {
      window.removeEventListener('hashchange', on)
      window.removeEventListener('popstate', on)
    }
  }, [])
  return slug
}
