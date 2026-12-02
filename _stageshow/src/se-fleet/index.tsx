import { MessageSquare, Square } from 'lucide-react'
import { Button, Check, Spinner, Stage } from '../se-kit'
import { Pane, Said, accentFor, useSiteTheme } from '../se-shared'
import './se-fleet.css'

// SERA, fleets: the fleet card. A still of a fleet at work on one request.
// The card says its shape and how long it has run, the one sentence that is
// true when it's done, and a row per member: its name, agent and role, and how
// it stands. One author has reported PASS, another is running the tests in
// its own copy of the folder, and a verifier is checking the first one's work.
// Under them, the board and Stop All.
//
// Framed like the page's other stills: the window a gutter from the top and
// sides, off the foot of the stage, which ends just under the card: every
// word of the card stays whole and only the window's foot fades.
// Compact: the window off the right, the card alone: its line, the done line
// and the three members.
//
// Real strings: the request (the user guide's own example), the card's line,
// the done line, the three members and their states as SERA words them, Open
// Board, the post count and Stop All. Icons: lucide for SF Symbols; the check
// and the spinner are the kit's.

type Member = { name: string; facts: string; state: 'pass' | 'working'; detail: string; timer?: string; report?: string }
const MEMBERS: Member[] = [
  { name: 'retry', facts: 'Claude Code · Author · own copy', state: 'pass', detail: 'Reported PASS · #7', report: 'Retries with backoff are in; 6 tests pass.' },
  { name: 'timeout', facts: 'Claude Code · Author · own copy', state: 'working', detail: 'Working · swift test', timer: '0:42' },
  { name: 'verifier', facts: 'Claude Code · Verifier', state: 'working', detail: 'Working · git diff main', timer: '0:08' },
]

export default function SeraFleet() {
  const theme = useSiteTheme()
  return (
    <Stage width={520} height={426} compact={{ below: 480, width: 358, height: 340 }} theme={theme} accent={accentFor(theme)} greys="cool" className="se sef">
      {(_s, _rect, layout) => (
        <Pane title="Retry and timeout">
          {layout === 'wide' && <Said>/fleet add retry and timeout options to the downloader, with tests</Said>}

          <div className="se-card sef-card">
            <div className="sef-top">
            <div className="sef-head">
              <span className="sef-title">Fleet · Split · 3 members</span>
              <span className="se-mono">2:14</span>
              {layout === 'wide' && <span className="se-mono sef-usage">48.2k tokens</span>}
            </div>
            <div className="sef-done">Done when: <code>swift test</code> passes with the new retry tests.</div>
            </div>

            <div className="sef-members">
              {MEMBERS.map((m) => (
                <div key={m.name} className="sef-member">
                  <span className="sef-glyph">
                    {m.state === 'pass' ? <Check on size={15} className="sef-pass" /> : <Spinner size={14} className="sef-spin" />}
                  </span>
                  <span className="sef-words">
                    <span className="sef-line">
                      <span className="sef-name">{m.name}</span>
                      <span className="sef-facts">{m.facts}</span>
                    </span>
                    <span className="se-mono">{m.detail}{m.timer ? <span className="sef-timer">{m.timer}</span> : null}</span>
                    {m.report && <span className="sef-report">{m.report}</span>}
                  </span>
                </div>
              ))}
            </div>

            {layout === 'wide' && (
            <div className="sef-foot">
              <Button size="small" className="se-mini" icon={<MessageSquare size={12} strokeWidth={2} />}>Open Board</Button>
              <span className="sef-posts">9 posts</span>
              <Button size="small" className="se-mini sef-stop" icon={<Square size={10} strokeWidth={2.4} fill="currentColor" />}>Stop All</Button>
            </div>
            )}
          </div>
        </Pane>
      )}
    </Stage>
  )
}
