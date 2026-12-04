import type { CSSProperties } from 'react'
import { Check, Square } from 'lucide-react'
import { Bar, Button, Roll, Stage, Window, type Act, type Layout } from '../se-kit'
import { AppIcon, accentFor, useSiteTheme } from '../se-shared'
import './se-apps.css'

// SERA using an app while you watch. A reply is open in Mail. SERA's bar
// comes up at the foot of the screen ("SERA is using Mail", with Stop), and
// its own pointer, a white arrow lit like the orb, travels to the message
// with a caption riding beside it. The reply is typed. The pointer goes to
// Send and stops there: "Needs your yes", and SERA asks "Let SERA press
// “Send” in Mail? This can't be undone." Your own pointer comes in and
// presses Approve; only then does SERA's press Send, and the message goes.
// The next reply arriving is the loop's reset.
//
// Wide: the desktop fills the stage. Mail's window is one gutter in from the
// top and left and runs off the foot; the question sits beside Send, over the
// window's right edge. Compact: no menu bar and no bar; the window, short and
// a gutter from the top and both sides and running off the foot, without its
// Subject line; the question sits over its lower part, a gutter from the edges.
//
// Real strings: the bar's title and Stop (ComputerOverlay.swift), "Needs your
// yes" and the question with Approve and Don't (ComputerUse.swift,
// OrbPopups.swift), the reply's recipient, subject and words, and the two
// captions, which in SERA are the agent's own note on each step. The menu bar
// and the message being answered are lines. The pointer is SERA's, from the
// app's own outline (ComputerOverlay.swift's PointerShape). Mail's icon is
// macOS's own; Stop's square is lucide, standing in for an SF Symbol.

type Spot = 'bar' | 'body' | 'send'
type S = { bar: boolean; ptr: Spot; shown: boolean; cap: string; typing: boolean; quiet: boolean; body: string; ask: boolean; press: boolean; sent: boolean; gone: boolean }

const REPLY = 'Friday works. 3:00 at the studio?'
const initial: S = { bar: false, ptr: 'bar', shown: false, cap: '', typing: false, quiet: false, body: '', ask: false, press: false, sent: false, gone: false }
const POSTER: S = { bar: true, ptr: 'send', shown: true, cap: 'Needs your yes', typing: false, quiet: false, body: REPLY, ask: true, press: false, sent: false, gone: false }

async function script(a: Act<S>) {
  await a.wait(900)

  // 1. SERA starts: its bar comes up, and its pointer sets out from it
  a.mark('start')
  await a.set({ bar: true })
  await a.wait(450)
  await a.set({ shown: true, ptr: 'body', cap: 'Writing the reply' })
  await a.wait(1100)

  // 2. The reply, typed where the pointer landed
  a.mark('type')
  await a.set({ typing: true })
  await a.type('body', REPLY, { interval: 44 })
  await a.set({ typing: false })
  await a.wait(600)

  // 3. To Send, and no further: SERA asks
  a.mark('ask')
  // The caption steps aside for the trip and comes back with the new line
  await a.set({ quiet: true })
  await a.wait(220)
  await a.set({ ptr: 'send', cap: 'Needs your yes' })
  await a.wait(800)
  await a.set({ quiet: false })
  await a.wait(350)
  await a.set({ ask: true })
  await a.wait(1500)

  // 4. Your own pointer says yes
  a.mark('approve')
  await a.enter({ at: 'approve', x: 0.5, y: 0.86 })
  await a.wait(200)
  await a.click({ at: 'approve', x: 0.5, y: 0.86 })
  await a.set({ ask: false, cap: 'Sending it' })
  // Yours goes back to what you were doing
  void a.move(a.layout === 'wide' ? { x: 1030, y: 470 } : { x: 380, y: 280 }, { duration: 700 })
  await a.wait(450)

  // 5. Only now does SERA press Send
  a.mark('send')
  await a.set({ press: true })
  await a.wait(160)
  await a.set({ press: false, sent: true, cap: 'Sent the reply' })
  await a.wait(2600)

  // 6. SERA is done: its bar and pointer leave, the sent message goes, and the next reply opens
  a.mark('reset')
  await a.set({ bar: false, shown: false })
  await a.wait(350)
  await a.set({ gone: true })
  await a.wait(450)
  a.snap({ body: '', sent: false, ptr: 'bar', cap: '', quiet: false })
  await a.set({ gone: false })
  await a.wait(700)
}

/** SERA's pointer, from the app's outline: tip at the top left, a rounded tail, the orb's light around the tip. */
function Pointer({ at, shown, press, cap, quiet, flip }: { at: { x: number; y: number }; shown: boolean; press: boolean; cap: string; quiet: boolean; flip: boolean }) {
  return (
    <span className="sea-ptr" data-on={shown || undefined} data-press={press || undefined} style={{ transform: `translate(${at.x}px, ${at.y}px)` }} aria-hidden>
      <span className="sea-ptr__light" />
      <svg className="sea-ptr__arrow" width="19" height="25" viewBox="-1 -1 19 25">
        <path d="M0 0V17.02Q2.04 17.02 5.1 13.8L8.5 22.08Q11.22 23 12.58 19.78L9.18 11.96H15.3Q17.34 11.96 15.98 10.12Z" />
      </svg>
      <span className="sea-cap" data-on={(cap !== '' && !quiet) || undefined} data-flip={flip || undefined}>
        <span className="sea-cap__dots" data-on={cap === 'Writing the reply' || undefined}><i /><i /><i /></span>
        <Roll>{cap || ' '}</Roll>
      </span>
    </span>
  )
}

function Mail({ s, layout }: { s: S; layout: Layout }) {
  return (
    <Window
      className="sea-mail"
      title="Re: Friday review"
      toolbar={
        <Button variant={s.sent ? 'secondary' : 'primary'} size="small" data-target="send" data-pressed={s.press || undefined} className="sea-send" icon={s.sent ? <Check size={12} strokeWidth={2.6} /> : undefined}>
          {s.sent ? 'Sent' : 'Send'}
        </Button>
      }
    >
      <div className="sea-compose">
        <div className="sea-field"><span className="sea-field__label">To:</span><span className="sea-field__value">Ada Okafor</span></div>
        <div className="sea-field sea-field--subject"><span className="sea-field__label">Subject:</span><span className="sea-field__value">Re: Friday review</span></div>
        <div className="sea-body" data-target="body">
          <span className="sea-typed" data-typing>{s.body}</span>
          <span className="sea-caret" data-on={s.typing || undefined} />
        </div>
        <div className="sea-quoted">
          <Bar w={132} h={6} tone={3} />
          {[84, 91, 62, 88, 47].map((w, i) => <Bar key={i} w={`${w}%`} h={6} tone={2} />)}
        </div>
      </div>
    </Window>
  )
}

export default function SeraApps() {
  const theme = useSiteTheme()
  return (
    <Stage<S>
      width={1000}
      height={560}
      compact={{ below: 760, width: 358, height: 296 }}
      theme={theme}
      accent={accentFor(theme)}
      greys="cool"
      play="loop"
      initial={initial}
      poster={POSTER}
      script={script}
      cursor={{ at: { wide: { x: 1030, y: 470 }, compact: { x: 380, y: 280 } }, style: 'real', idle: 1200 }}
      className="se sea"
    >
      {(s, rect, layout) => {
        const body = rect('body')
        const send = rect('send')
        const bar = rect('bar')
        // Where the pointer's tip is: just under where the words start, so what's written is never
        // under it (SERA steps off a field to watch), at Send's corner
        // (so its name stays readable, as SERA does on a small button), or at rest by the bar.
        const at =
          s.ptr === 'body' ? { x: body.x + 4, y: body.y + 50 }
          : s.ptr === 'send' ? { x: send.x + send.width - 6, y: send.y + send.height - 7 }
          : { x: bar.x + bar.width / 2, y: bar.y - 26 }
        const ask = (
          <div className="sea-ask" data-on={s.ask || undefined}>
            <div className="sea-ask__label">Your OK?</div>
            <div className="sea-ask__title">Let SERA press “Send” in Mail? This can’t be undone.</div>
            <div className="sea-ask__actions">
              <Button variant="primary" size="medium" data-target="approve" data-cursor="pointer">Approve</Button>
              <Button size="medium">Don’t</Button>
            </div>
          </div>
        )
        return (
          <div className="sea-desk">
            <div className="sea-wall" />
            <div className="sea-menubar">
              <span className="sea-menubar__side">
                <Bar w={38} h={7} tone={5} />
                {[24, 28, 22, 34].slice(0, layout === 'compact' ? 2 : 4).map((w, i) => <Bar key={i} w={w} h={6} tone={4} />)}
              </span>
              <span className="sea-menubar__side">
                <Bar w={14} h={9} r={3} tone={4} />
                <Bar w={14} h={9} r={3} tone={4} />
                <Bar w={62} h={6} tone={5} />
              </span>
            </div>

            <div className="sea-slot" data-gone={s.gone || undefined}>
              <Mail s={s} layout={layout} />
            </div>

            {ask}

            <div className="sea-bar" data-target="bar" data-on={s.bar || undefined}>
              <span className="sea-bar__icon"><AppIcon of="mail" size={26} /><i className="sea-bar__orb" /></span>
              <span className="sea-bar__words">
                <span className="sea-bar__title">SERA is using Mail</span>
                <span className="sea-bar__line"><Roll>{s.cap || 'Press Escape twice to stop'}</Roll></span>
              </span>
              <span className="sea-bar__stop"><Square size={10} strokeWidth={0} fill="currentColor" />Stop</span>
            </div>

            <Pointer at={at} shown={s.shown} press={s.press} cap={s.cap} quiet={s.quiet} flip={layout === 'compact' && s.ptr === 'send'} />
          </div>
        )
      }}
    </Stage>
  )
}
