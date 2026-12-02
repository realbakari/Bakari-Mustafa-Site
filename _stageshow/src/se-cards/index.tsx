import { Check, ChevronDown, MapPin, Users } from 'lucide-react'
import { Button, Stage } from '../se-kit'
import { AppIcon, Pane, Said, accentFor, useSiteTheme } from '../se-shared'
import './se-cards.css'

// SERA, what it shows: cards. A still of a conversation after one request.
// The steps fold into one sentence, and under it sit the things SERA touched:
// the app it opened with its own icon and whether it's running, tomorrow's
// events as time blocks in each calendar's colour, and the file it looked at
// with where it lives, each with the buttons that make sense for it.
//
// Framed like the page's other stills: SERA's window a gutter from the top
// and sides, off the foot of the stage, where it fades over the file card.
// Compact: the window off the right, with the app and the day's events: the
// request there is the shorter one the hero's phone design asks.
//
// Real strings: the request, the sentence, the three cards. The window's
// title is the conversation's. Icons: lucide for SF Symbols; the app and file
// icons are macOS's own. The people and places are made up.

const EVENTS = [
  { start: '9:30 am', end: '9:45 am', title: 'Stand-up', tint: '#1e88ff' },
  { start: '12:30 pm', end: '1:30 pm', title: 'Lunch with Ada', place: 'Corner Table, King Street', tint: '#30b85a' },
  { start: '3:00 pm', end: '4:00 pm', title: 'Design review', people: 'Ada Lovelace, Sam Okafor', tint: '#f39a1d' },
]

export default function SeraCards() {
  const theme = useSiteTheme()
  return (
    <Stage width={520} height={480} compact={{ below: 480, width: 358, height: 356 }} theme={theme} accent={accentFor(theme)} greys="cool" className="se sec">
      {(_s, _rect, layout) => (
        <Pane title="Tomorrow">
          {layout === 'wide' && <Said>Open Notes, show me tomorrow and find the launch plan</Said>}

          <div className="sec-group">
            <Check className="sec-group__tick" size={13} strokeWidth={2.6} />
            <span className="sec-group__sentence">{layout === 'wide' ? 'Opened Notes, checked 3 events and looked at Launch plan.rtf' : 'Opened Notes and checked 3 events'}</span>
            <ChevronDown className="sec-group__chevron" size={13} strokeWidth={2.4} />
          </div>

          <div className="sec-cards">
            <div className="se-card sec-app">
              <AppIcon of="notes" size={32} />
              <div className="sec-words">
                <span className="sec-title">Notes</span>
                <span className="sec-sub">Opened · Running</span>
              </div>
              <span className="sec-buttons">
                <Button size="small" className="se-mini">Show</Button>
                <Button size="small" className="se-mini">Quit</Button>
              </span>
            </div>

            <div className="se-card sec-events">
              <div className="sec-events__head">
                <AppIcon of="calendar" size={20} />
                <span className="sec-caption">Tomorrow · Fri 4 Dec</span>
                <Button size="small" className="se-mini">Open Calendar</Button>
              </div>
              {EVENTS.map((e) => (
                <div key={e.title} className="sec-event">
                  <span className="sec-event__time">
                    <span>{e.start}</span>
                    <span>{e.end}</span>
                  </span>
                  <span className="sec-event__rule" style={{ background: e.tint }} />
                  <span className="sec-event__words">
                    <span className="sec-title">{e.title}</span>
                    {e.place && <span className="sec-sub sec-event__fact"><MapPin size={12} strokeWidth={1.9} />{e.place}</span>}
                    {e.people && <span className="sec-sub sec-event__fact"><Users size={12} strokeWidth={1.9} />{e.people}</span>}
                  </span>
                </div>
              ))}
            </div>
            {layout === 'wide' && (
            <div className="se-card sec-file">
              <div className="sec-file__head">
                <AppIcon of="document" size={40} />
                <div className="sec-words">
                  <span className="sec-title">Launch plan.rtf</span>
                  <span className="sec-sub">Rich Text Document · 48 KB · yesterday</span>
                  <span className="se-mono">~/Documents/Launch</span>
                </div>
              </div>
              <span className="sec-buttons">
                <Button size="small" className="se-mini">Open</Button>
                <Button size="small" className="se-mini">Reveal</Button>
                <Button size="small" className="se-mini">Mention</Button>
              </span>
            </div>
            )}

          </div>
        </Pane>
      )}
    </Stage>
  )
}
