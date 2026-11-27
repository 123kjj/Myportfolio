import type { CSSProperties, ReactNode } from 'react'

type SvgProps = { className?: string; style?: CSSProperties; color?: string }

export function Sparkle({ className, style, color = 'currentColor' }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 1.5c.6 4.6 2.6 7.4 9.5 10.5-6.9 3.1-8.9 5.9-9.5 10.5-.6-4.6-2.6-7.4-9.5-10.5C9.4 8.9 11.4 6.1 12 1.5Z" fill={color} />
    </svg>
  )
}

export function Heart({ className, style, color = 'currentColor' }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-9-9.3C1.9 7.7 4 4.5 7.3 4.5c2 0 3.5 1.1 4.7 2.8 1.2-1.7 2.7-2.8 4.7-2.8 3.3 0 5.4 3.2 4.3 6.7-1.5 4.7-9 9.3-9 9.3Z" fill={color} />
    </svg>
  )
}

export function Flower({ className, style, color = '#F7DDE6', center = '#D9A93A' }: SvgProps & { center?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10.5" rx="7" ry="9.5" fill={color} stroke="#282631" strokeWidth="1.2" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5" fill={center} stroke="#282631" strokeWidth="1.2" />
    </svg>
  )
}

export function Squiggle({ className, style, color = 'currentColor' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 16" className={className} style={style} aria-hidden="true" fill="none">
      <path d="M2 9c8-8 14 6 22-1s14 6 22-1 14 6 22-1 14 6 22-1 14 6 22-1" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/** Hand-drawn arrow for annotations. */
export function Arrow({ className, style, flip }: SvgProps & { flip?: boolean }) {
  return (
    <svg viewBox="0 0 70 40" className={className} style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true" fill="none">
      <path d="M3 8c14 22 36 26 58 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M53 20l9 8-11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Scalloped edge between sections, like the edge of a paper doily. */
export function Scallop({ color, flip, className }: { color: string; flip?: boolean; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        height: 18,
        width: '100%',
        backgroundImage: `radial-gradient(circle at 14px ${flip ? '0' : '18px'}, ${color} 13px, transparent 13.5px)`,
        backgroundSize: '28px 18px',
        backgroundRepeat: 'repeat-x',
        transform: flip ? 'none' : undefined,
      }}
    />
  )
}

/** Section heading: serif title + handwritten side note. Different alignment per section. */
export function SectionHead({
  title,
  note,
  align = 'left',
  children,
  id,
}: {
  title: ReactNode
  note?: string
  align?: 'left' | 'center'
  children?: ReactNode
  id?: string
}) {
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}>
      <h2 id={id} className="display text-[clamp(2.4rem,5.5vw,4.2rem)] text-ink">
        {title}
      </h2>
      {note && <p className="hand text-2xl text-ink-soft mt-2 -rotate-1">{note}</p>}
      {children && <div className="mt-5 text-ink-soft text-lg prose-col mx-auto">{children}</div>}
    </div>
  )
}
