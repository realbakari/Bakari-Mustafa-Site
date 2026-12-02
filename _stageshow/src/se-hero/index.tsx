import { Check, Mic, Plus, SquareArrowOutUpRight } from 'lucide-react'
import { Bar, Collapse, Roll, Stage, Stream, Window, type Act, type Layout } from '../se-kit'
import { AppIcon, Halo, accentFor, useSiteTheme } from '../se-shared'
import './se-hero.css'

// SERA, its hero: SERA Bar over a desktop. ⌥Space summons the floating glass
// bar near the top of the screen, over the browser you were in ("in Safari").
// A request is typed and Return sends it: the bar grows a run card with the
// request, the steps SERA Core takes on the Mac, each with the icon of the
// app it touched, then the answer, and the receipt that says who handled it.
// ⌥Space again puts the bar away, which is the loop's reset, with its cause
// on screen.
//
// Wide: the desktop fills the stage. The browser window behind is one gutter
// in from the top and left and runs off the right and the foot, a page with a
// warm picture across its top open in it. The bar is where SERA puts it,
// centred, about a fifth of the way down: over the picture, with its run card
// reaching down over the page's text, so the glass has both to sit on.
// Compact: the desktop and the bar alone, the bar a gutter from each side.
//
// Real strings: the placeholder, "in Safari", the request, the two steps as
// SERA Core words them ("Opened Notes", "Read 3 events"), the answer, the
// receipt, New and Open in SERA. The menu bar and the page behind are lines.
// The halo is SERA's mark, from the app's geometry. Icons: lucide, at one size
// and stroke, standing in for SF Symbols; the app icons are macOS's own.

type S = { open: boolean; draft: string; sent: boolean; steps: number; answering: boolean; words: number; done: boolean }

// The phone column has room for a shorter request, so it asks only the second half.
const SAY = {
  wide: { request: 'Open Notes and tell me what’s on tomorrow', answer: 'Notes is open. Tomorrow you have three events: stand-up at 9:30, lunch with Ada at 12:30 and the design review at 3:00.', steps: 2 },
  compact: { request: 'What’s on tomorrow?', answer: 'Tomorrow you have three events: stand-up at 9:30, lunch with Ada at 12:30 and the design review at 3:00.', steps: 1 },
}
const words = (layout: Layout) => SAY[layout].answer.split(' ').length

const initial: S = { open: false, draft: '', sent: false, steps: 0, answering: false, words: 0, done: false }
const POSTER: S = { open: true, draft: '', sent: true, steps: 2, answering: true, words: 99, done: true }

async function script(a: Act<S>) {
  const say = SAY[a.layout]
  await a.wait(800)

  // 1. ⌥Space: the bar rises into place
  a.mark('summon')
  await a.key('alt+space')
  await a.set({ open: true })
  await a.wait(700)

  // 2. The request
  a.mark('type')
  await a.type('draft', say.request, { interval: 42 })
  await a.wait(450)

  // 3. Return: the bar grows its run card
  a.mark('send')
  await a.key('return')
  await a.set({ sent: true, draft: '' })
  await a.wait(650)

  // 4. SERA Core's steps, each as it finishes
  a.mark('steps')
  await a.set({ steps: 1 })
  await a.wait(520)
  if (say.steps > 1) {
    await a.set({ steps: 2 })
    await a.wait(600)
  }

  // 5. The answer, then the receipt
  a.mark('answer')
  await a.set({ answering: true })
  await a.wait(140)
  for (let i = 1; i <= words(a.layout); i++) {
    a.put({ words: i })
    await a.wait(45)
  }
  await a.wait(250)
  a.mark('receipt')
  await a.set({ done: true })
  await a.wait(2800)

  // 6. ⌥Space again puts the bar away
  a.mark('dismiss')
  await a.key('alt+space')
  await a.set({ open: false })
  await a.wait(320)
  a.snap(initial)
  await a.wait(130)
}

function Step({ icon, title, detail }: { icon: 'notes' | 'calendar'; title: string; detail: string }) {
  return (
    <div className="seh-step">
      <Check className="seh-step__tick" size={12} strokeWidth={2.6} />
      <AppIcon of={icon} size={16} />
      <span className="seh-step__title">{title}</span>
      <span className="seh-step__detail">{detail}</span>
    </div>
  )
}

function SeraBar({ s, layout }: { s: S; layout: Layout }) {
  const working = s.sent && !s.done
  const say = SAY[layout]
  const wide = layout === 'wide'
  return (
    <div className="seh-bar" data-open={s.open || undefined}>
      <div className="seh-input">
        <Halo size={layout === 'compact' ? 26 : 30} turn={working ? 'on' : s.done ? 'hold' : undefined} />
        <span className="seh-field">
          <span className="seh-typed" data-typing>{s.draft}</span>
          <span className="seh-caret" data-typing={s.draft !== '' || undefined} />
          <span className="seh-hint" data-typing data-on={(!s.sent && s.draft === '') || undefined}>What should SERA do?</span>
          <span className="seh-hint" data-typing data-on={(s.sent && s.draft === '') || undefined}>Follow up…</span>
        </span>
        {layout === 'wide' && <span className="seh-chip">in Safari</span>}
        <span className="seh-mic"><Mic size={16} strokeWidth={1.9} /></span>
      </div>

      <div className="seh-run" data-on={s.sent || undefined}>
        <div className="seh-did">
        <div className="seh-request">{say.request}</div>
        {wide && (
          <Collapse open={s.steps >= 1}>
            <Step icon="notes" title="Opened Notes" detail={'open -a "Notes"'} />
          </Collapse>
        )}
        <Collapse open={s.steps >= (wide ? 2 : 1)}>
          <Step icon="calendar" title="Read 3 events" detail="Tomorrow" />
        </Collapse>
        </div>
        <div className="seh-said">
        <Collapse open={s.sent && !s.answering}>
          <div className="seh-working">Working…</div>
        </Collapse>
        <Collapse open={s.answering} solid>
          <div className="seh-answer"><Stream text={say.answer} count={s.words} /></div>
        </Collapse>
        <div className="seh-foot">
          <span className="seh-receipt"><Roll>{s.done ? 'Done · 1.2s · SERA Core · on-device' : 'Working 0:01'}</Roll></span>
          <span className="seh-foot__actions">
            <span className="seh-action"><Plus size={13} strokeWidth={2} />New</span>
            <span className="seh-action"><SquareArrowOutUpRight size={12} strokeWidth={2} />Open in SERA</span>
          </span>
        </div>
        </div>
      </div>
    </div>
  )
}

function Page() {
  return (
    <div className="seh-page">
      <div className="seh-page__banner" />
      <Bar w={260} h={14} tone={3} />
      {[72, 66, 70, 48, 68, 61, 40].map((w, i) => <Bar key={i} w={`${w}%`} h={7} tone={2} />)}
    </div>
  )
}

export default function SeraHero() {
  const theme = useSiteTheme()
  return (
    <Stage<S>
      width={1000}
      height={560}
      compact={{ below: 760, width: 358, height: 350 }}
      theme={theme}
      accent={accentFor(theme)}
      greys="cool"
      play="loop"
      initial={initial}
      poster={POSTER}
      script={script}
      keys={{ wide: 'bottom-right', compact: 'bottom' }}
      className="se seh"
    >
      {(s, _rect, layout) => (
        <div className="seh-desk">
          <div className="seh-wall" />
          <div className="seh-menubar">
            <span className="seh-menubar__side">
              <Bar w={38} h={7} tone={5} />
              {[24, 28, 22, 34].slice(0, layout === 'compact' ? 2 : 4).map((w, i) => <Bar key={i} w={w} h={6} tone={4} />)}
            </span>
            <span className="seh-menubar__side">
              <Halo size={14} className="seh-menubar__halo" />
              <Bar w={14} h={9} r={3} tone={4} />
              <Bar w={14} h={9} r={3} tone={4} />
              <Bar w={62} h={6} tone={5} />
            </span>
          </div>
          {layout === 'wide' && (
            <Window className="seh-back" url="bakarimustafa.com" nav>
              <Page />
            </Window>
          )}
          <SeraBar s={s} layout={layout} />
        </div>
      )}
    </Stage>
  )
}
