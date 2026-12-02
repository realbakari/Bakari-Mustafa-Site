import { ChevronDown, ChevronRight, Circle, Ellipsis } from 'lucide-react'
import { Segmented, Stage, type Layout } from '../se-kit'
import { Pane, accentFor, useSiteTheme } from '../se-shared'
import './se-changes.css'

// SERA, the development loop: the Changes panel. A still of what one request
// did to a project: the panel's tabs, the view (uncommitted changes) with its
// totals, and the first file open to its numbered diff, removed lines tinted
// red and added lines green, as SERA draws them. A second, new file waits
// closed under it.
//
// Framed like the page's other stills: the window a gutter from the top and
// sides, off the foot of the stage, fading over the second file and what
// follows. Compact: the same, with shorter lines of code in view.
//
// Real strings: the tabs, the view's name, the file names and folders, the
// counts and the diff. The code is made up, and short on purpose.

type Line = { old?: number; now?: number; kind?: 'add' | 'del'; text: string }
const DIFF: Line[] = [
  { old: 41, now: 41, text: 'var request = URLRequest(url: url)' },
  { old: 42, kind: 'del', text: 'let data = try await fetch(request)' },
  { old: 43, kind: 'del', text: 'return data' },
  { now: 42, kind: 'add', text: 'request.timeoutInterval = opts.timeout' },
  { now: 43, kind: 'add', text: 'return try await retry(opts.retries) {' },
  { now: 44, kind: 'add', text: '    try await fetch(request)' },
  { now: 45, kind: 'add', text: '}' },
  { old: 44, now: 46, text: '}' },
]

function File({ kind, name, folder, added, removed, open }: { kind: 'M' | 'A'; name: string; folder: string; added: number; removed?: number; open?: boolean }) {
  const Chevron = open ? ChevronDown : ChevronRight
  return (
    <div className="sech-file">
      <Chevron className="sech-file__chevron" size={12} strokeWidth={2.6} />
      <span className="sech-kind" data-kind={kind}>{kind}</span>
      <span className="sech-file__words">
        <span className="sech-file__name">{name}</span>
        <span className="sech-file__folder">{folder}</span>
      </span>
      <span className="sech-counts">
        <span className="sech-add">+{added}</span>
        {removed ? <span className="sech-del">−{removed}</span> : null}
      </span>
      <Circle className="sech-file__stage" size={14} strokeWidth={1.8} />
    </div>
  )
}

function Changes({ layout }: { layout: Layout }) {
  return (
    <div className="sech-panel">
      <Segmented className="sech-tabs" items={layout === 'compact' ? ['Changes', 'Files', 'Terminal'] : ['Changes', 'Files', 'Terminal', 'Browser']} value={0} />
      <div className="sech-head">
        <span className="sech-scope">Uncommitted changes<ChevronDown size={12} strokeWidth={2.4} /></span>
        <span className="sech-counts">
          <span className="sech-add">+44</span>
          <span className="sech-del">−2</span>
        </span>
        <Ellipsis className="sech-more" size={15} strokeWidth={2} />
      </div>
      <File kind="M" name="Downloader.swift" folder="Sources/Downloader" added={4} removed={2} open />
      <div className="sech-diff">
        <div className="sech-hunk"><span>{layout === 'compact' ? '⋯ func download(_ url: URL)' : '⋯ func download(_ url: URL) async throws -> Data'}</span></div>
        {DIFF.map((l, i) => (
          <div key={i} className="sech-line" data-kind={l.kind}>
            <span className="sech-num">{l.old ?? ''}</span>
            <span className="sech-num">{l.now ?? ''}</span>
            <span className="sech-sign">{l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ''}</span>
            <span className="sech-code">{l.text}</span>
          </div>
        ))}
      </div>
      <File kind="A" name="RetryTests.swift" folder="Tests/DownloaderTests" added={38} />
      <File kind="M" name="README.md" folder="" added={2} />
    </div>
  )
}

export default function SeraChanges() {
  const theme = useSiteTheme()
  return (
    <Stage width={520} height={440} compact={{ below: 480, width: 358, height: 356 }} theme={theme} accent={accentFor(theme)} greys="cool" className="se sech">
      {(_s, _rect, layout) => (
        <Pane title="Retry and timeout">
          <Changes layout={layout} />
        </Pane>
      )}
    </Stage>
  )
}
