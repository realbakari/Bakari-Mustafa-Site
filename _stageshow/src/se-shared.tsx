import { useEffect, useState, type ReactNode } from 'react'
import { PanelRight } from 'lucide-react'
import { Window } from './se-kit'
import './se-shared.css'

// Pieces shared by SERA's scenes: the halo (SERA's mark), the app icons its
// steps and cards show, the conversation window the three stills sit in, and
// the page's light or dark theme, which the scenes follow.

/** The icons of the apps and files the scenes touch, as macOS draws them. Served from the site's assets. */
export const ICON = {
  notes: '/assets/img/sera/scene/notes.png',
  calendar: '/assets/img/sera/scene/calendar.png',
  safari: '/assets/img/sera/scene/safari.png',
  document: '/assets/img/sera/scene/document.png',
  mail: '/assets/img/sera/scene/mail.png',
}

/** An app's or file's own icon. */
export function AppIcon({ of, size }: { of: keyof typeof ICON; size: number }) {
  return <img className="se-appicon" src={ICON[of]} width={size} height={size} alt="" draggable={false} />
}

/**
 * SERA's mark, from the app's own geometry (SeraLogo.swift): a core, an outer
 * arc open to the bottom left and an inner arc open to the top right. While
 * SERA works (`turn="on"`) the inner arc takes the accent and the two arcs
 * turn against each other; `turn="hold"` rests them where they stopped.
 * Each arc is its own drawing, turned whole, so nothing leaves its box.
 */
export function Halo({ size, turn, className }: { size: number; turn?: 'on' | 'hold'; className?: string }) {
  const line = Math.max(1.4, size * 0.09)
  const c = size / 2
  const outer = c - line / 2
  const inner = size * 0.29
  const box = { width: size, height: size, viewBox: `0 0 ${size} ${size}` }
  return (
    <span className={`se-halo${className ? ` ${className}` : ''}`} data-turn={turn} style={{ width: size, height: size }} aria-hidden>
      <svg className="se-halo__outer" {...box} fill="none" strokeLinecap="round" strokeWidth={line}>
        <path d={`M ${c} ${c + outer} A ${outer} ${outer} 0 1 0 ${c - outer} ${c}`} />
        <circle className="se-halo__core" cx={c} cy={c} r={size * 0.12} stroke="none" />
      </svg>
      <svg className="se-halo__inner" {...box} fill="none" strokeLinecap="round" strokeWidth={line}>
        <path d={`M ${c} ${c - inner} A ${inner} ${inner} 0 1 0 ${c + inner} ${c}`} />
      </svg>
    </span>
  )
}

/** The site's theme: the body carries data-theme="dark" when the reader has chosen dark. */
export function useSiteTheme(): 'light' | 'dark' {
  const read = (): 'light' | 'dark' => (typeof document !== 'undefined' && document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light')
  const [theme, setTheme] = useState(read)
  useEffect(() => {
    const watch = new MutationObserver(() => setTheme(read()))
    watch.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] })
    return () => watch.disconnect()
  }, [])
  return theme
}

/** SERA's accent is the Mac's own: system blue. */
export const accentFor = (theme: 'light' | 'dark') => (theme === 'dark' ? '#0a84ff' : '#007aff')

/**
 * The frame the three stills share: SERA's window, with the conversation's
 * title, its agent and autonomy mode and the Project panel's button in the
 * toolbar. It sits a gutter from the top and sides and runs off the foot of
 * its stage, where it fades out.
 */
export function Pane({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="se-pane">
      <Window
        className="se-pane__window"
        title={title}
        toolbar={
          <span className="se-pane__tools">
            <span className="se-pane__agent">Claude Code · Ask first</span>
            <PanelRight size={15} strokeWidth={1.8} />
          </span>
        }
      >
        <div className="se-pane__body">{children}</div>
      </Window>
    </div>
  )
}

/** Your message, on the right. */
export function Said({ children }: { children: ReactNode }) {
  return <div className="se-said">{children}</div>
}
