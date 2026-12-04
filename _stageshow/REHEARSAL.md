# Rehearsal

Two scenes for `/the-message/mac/`, filmed with Stageshow's `film.mjs` on the local Jekyll page.

## Hero (`src/tm-hero`)

- **Gold copied:** `hero-demo` (structure, beats, targets), framed as `linear`'s wide hero on the page's white ground.
- **Story:** a sermon is open. The cursor clicks the reading "Revelation 10:1‑7." in paragraph 35, the Scripture panel slides in with the passage, it holds, and the Scripture button in the toolbar closes it. About 11 seconds.
- **Poster:** the panel open, with the reading highlighted beside the passage.
- **Real strings:** the title block, paragraph 35 as the API's transcript has it, the reading, and Revelation 10:1–3 (KJV). Everything else is placeholder lines.
- **Compact (358):** the reader alone, starting at paragraph 35, with the panel over its right side.

## Sunday (`src/tm-sunday`)

- **Gold copied:** `hero-demo` for the satellite coming forward and the keys; `static-card` for the satellite straddling the window's edge.
- **Story:** the projector is on from the first frame with "Opening Prayer". The right arrow steps to Revelation 10:1, 10:2, then a quote from The First Seal. Present starts the service again from the top. About 11 seconds.
- **Poster:** Revelation 10:1 on the projector beside the plan.
- **Compact (358):** the window off the bottom, the projector under the first item.

## Go Live (`src/tm-live`)

- **Gold copied:** `dark-hero` for a dark window on a light page (depth from surface steps, one lit colour: the live red) and the status that changes on its own control; `hero-demo` for the cursor's beats and named targets. Framed like `tm-sunday`: inset by one gutter, running off the bottom.
- **Story:** Starting Soon counts down; Go Live turns the button to End, starts the LIVE clock and turns the tally red; as the countdown reaches 0:00 a cut to Words fills the monitor with Revelation 5:1; Next steps it to 5:2. The reset is the operator's: End, Starting Soon, and ‹ back to the first verse. About 15 seconds.
- **Poster:** live at 12:34 with Revelation 5:1 on the monitor and Words on air.
- **Real strings:** the six scene names, the slate (Branham Tabernacle, We’ll begin shortly), Revelation 5:1–3 (KJV), the toolbar's Go Live, Record and This Mac / OBS. The settings column is lines, cut by the window's foot.
- **Compact (358):** the monitor alone under Go Live, with three scenes in a row beneath it; no words strip, so the cut is the payoff and Next is left out.

## Checked

- All three scenes at 1280 and 390, full loop, on the real page (`--select #tm-hero-stage`, `#tm-sunday-stage`, `#tm-live-stage`).
- Reduced motion at 1280: both posters.
- `tsc --noEmit` over `src/main.tsx`.
- Literata: the scenes mount once it loads (at most 1.5 s), which removed a reflow jump at 0.2 s.

## Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- The page's dark theme with the scenes running (the scenes keep their light theme by design).
- `film.mjs` reports `kit override` lines for the kit's own phone styles, because the bundle puts the kit's CSS and the scenes' in one file. No scene draws a phone.

## GatherKit hero (`src/gk-hero`)

Filmed with `film.mjs` on a local page that loads the bundle, and on the Jekyll page.

- **Gold copied:** `hero-demo` for the beats and named targets, `static-card` for the satellite straddling the window's edge, framed like the Message hero on the page's white ground.
- **Story:** the check-in window for the Spring Fundraising Gala shows Ready to Check In. Amara Okafor's printed ticket is held up to the scanner. The window says Welcome, Amara, with the organiser's note that she's speaking at 8 pm. The count goes from 41 to 42 of 120, and she tops Recently Checked In. It holds, then the cursor presses Undo on her row. In the app, Undo also clears the welcome, so the reset has a cause. About 10 seconds.
- **Poster:** Welcome, Amara, with her row in the list and 42 of 120.
- **Real strings:** the window title, the event and its date, the count, the outcome, the alert, three names in the list, and the ticket's name, type and code. The other list rows and the ticket's date are bars. The QR code is real: it encodes `GK1:7QFM3K9TBW2H`, the payload a GatherKit ticket carries.
- **Compact (358):** the main pane alone, off the bottom. Undo Check-In under the welcome resets it, and there's no ticket.

### Checked

- Both widths, full loop, on the local page and at 1280 and 390 on `/gatherkit/`.
- `tsc --noEmit` over `src/gatherkit.tsx`.

### Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- `film.mjs` reports these lines on purpose:
  - **`framing:` (window off centre).** The window sits right of centre to leave a wider left column for the ticket, which straddles its edge, as `framing.md` describes for a satellite.
  - **`lopsided:` on "Front Desk".** It's a text field, so its value is left-aligned, as in the app.
  - **`kit override`.** These lines come from the bundled kit CSS, as with The Message's scenes.
- The scan field is below the wide crop. The ticket being held up is what shows the scan.
- Go Live: `film.mjs` reports `vanishes with no exit` for the kit's `Swap`, which re-keys its incoming copy while a separate copy fades the old words out; nothing vanishes on screen.
- Go Live shows features first released in The Message 1.1.0.

## Kora (`src/ko-hero`, `src/ko-detail`, `src/ko-dupes`)

Filmed with `film.mjs` on a local page that loads the bundle, and on the Jekyll page.
Every string a scene shows is checked against Kora's source: the sidebar's All Assets, the
status bar's count and import summary (`ImportSummaryText`), the consent values
(`ConsentStatus+Presentation`), the history sentence (`ChangeDescription`) and the duplicate
sheet's title and explanation (`DuplicateCompareView`). The drop outline (3px accent, radius
10, inset 6), the placeholder tiles, the 8px thumbnail inset and the duration badge follow
Kora's AppKit grid. Photos are Unsplash crops; the names are made up.

### Hero (`src/ko-hero`)

- **Gold copied:** `upload` (a file dragged in, the list lighting up, the drag image and its
  hand-off), `finder` for the macOS window and sidebar, framed like the GatherKit hero: a
  satellite straddling the window's left edge over the sidebar's filler, the window running
  off the right.
- **Story:** a Finder window called Events holds a folder, Harmony Day 2026. It is dragged onto
  All Assets, which outlines itself as Kora's drop target. On the drop the activity button
  becomes a progress ring, two batches arrive at the top of the grid (newest imported first)
  as placeholders that fill in as their previews are made, the count rolls from 1,184 to
  1,220 items, and the status bar reads Imported 36 items · 2 duplicates skipped (Kora skips
  duplicates by default). The folder is still in Finder at the end. About 6 seconds, then it
  holds.
- **Plays once.** An import can't be undone with ⌘Z in Kora, so a loop would need a reset
  with no cause; the scene holds its payoff instead.
- **Poster:** the finished import, with the summary in the status bar.
- **Compact (358):** the library window alone in three columns; the import arrives without the
  drag, and the window keeps a landscape shape.

### Inspector (`src/ko-detail`)

- **Gold copied:** `stacked-cards` for the card on a quiet well, laid out as one panel pinned
  with one gutter and bled off the bottom (Kora's inspector is one panel), with a `Popover` and
  `Menu` for the pop-up button.
- **Story:** the item's date is unknown and shows as a dash. The cursor opens Consent and
  chooses Obtained; the value changes in place (the pop-up keeps one width), and a beat later
  the change lands at the top of History. Plays once and holds.
- **Real strings:** the title, Date Created and its dash, Consent and its six values, History
  and the new entry. Older history is bars, running past the stage.

### Duplicates (`src/ko-dupes`)

- **Gold copied:** `static-card` for a still with real words only on the decision.
- **A still:** Compare Possible Duplicates, the same photo twice at the thumbnail size Kora
  uses, and the two real choices. Cancel is left out so they carry the sheet.

### Checked

- All three scenes, full play, at 1280 and 390 on a local page that loads the bundle:
  `--gate` ends `rehearsal passed` for each.
- Reduced motion: each poster, which is also the page's fallback still
  (`assets/img/kora/hero.jpg`, `detail.jpg`, `duplicates.jpg`).
- The Jekyll page at 1280, 768 and 375 in light and dark site themes, with no horizontal
  scroll and no failed requests; the GatherKit and The Message scenes still mount and play
  with the kit at 1.1.1.
- `tsc --noEmit` over `src/kora.tsx`.

### Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- `film.mjs` reports `settle snap` on the kit's `Count` strip after each roll: the strip
  re-seats inside its one-line window, which clips it, so nothing moves on screen.
- `film.mjs` marks the runs `inconclusive` for sampling gaps in headless Chrome, not for a
  finding.

### Redrawn for Kora's quiet design (16 November 2026)

Kora dropped SF Symbols and its serif titles for Hugeicons and one system-font scale, with
"quiet chrome" (whitespace instead of boxes and rules). The three scenes follow, checked
against Kora's rendered screens and source:

- **Icons:** the Hugeicons Kora draws, from `src/ko-icons.ts` (see the README), monochrome,
  secondary in the sidebar. No lucide in Kora's scenes. The Finder folder is drawn as
  Finder's own blue folder, since it isn't Kora's.
- **Hero:** the sidebar in real words, in Kora's order (Library, Organise, Discover; Create is
  below the window's foot), with quiet count badges that roll with the import; the toolbar
  is macOS 26's taller bar with the title over its count (`LibraryView`), then view switch,
  sort, filter, and activity, import and inspector; the status bar's notice is Kora's green
  check, the summary and Details… (`ImportNoticeView`). Compact keeps the view switch and the
  activity ring in the toolbar and only the notice in the status bar, so nothing is sliced.
- **Inspector:** Kora's grouped form: the preview, then Description, Source & Rights and
  History, each a quiet fill with its label above (`AssetInspectorView`); Date Created's
  dash and Set… (`DateCreatedField`); the consent pop-up with AppKit's chevrons.
- **Duplicates:** the title at Kora's title size in the system font; Keep Both is the sheet's
  default button (`DuplicateCompareView`), so it takes the accent.
- The fallback stills (`assets/img/kora/hero.jpg`, `detail.jpg`, `duplicates.jpg`) were
  re-filmed from the posters with `--still --reduced --pad 0`.
- The Consent menu opens below its pop-up where there's room and otherwise shifts up to stay
  a gutter clear of the stage's foot, as AppKit shifts a pop-up's menu to fit the screen.

#### Checked

- `--gate` at 1280 and 390 on the Jekyll page: `rehearsal passed` for the hero and the
  inspector at both widths, and the duplicates still at 1280. The hero still reports the
  kit's `Count` strip settling (as above) and `settle snap` of 1.8px on a document
  thumbnail as its row opens; neither fails the gate.
- Posters at both widths, and the page at 1280, 768 and 375 in light and dark site themes,
  with no horizontal scroll.
- `tsc --noEmit` over `src/kora.tsx`.

#### Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- The scenes keep their light theme on the page's dark theme, as before.

## Takumi (`src/tk-hero`)

Filmed with `film.mjs` on the Jekyll page.

- **Gold copied:** `dark-hero` for a dark product on a light page (depth from surface steps, one lit
  colour per theme) and `hero-demo` for keys as the beats. No cursor: the story is the keyboard's.
- **Story:** the desktop in Ion, one window on the strip and the sky beside it. Super+Space grows the
  Core into the Palette, "theme" is typed and four themes rise from the field, the one in use
  nearest it. Up makes Sakura current and, after the shell's 350 ms dwell, Sakura takes the whole
  desktop: sky, window, Core and emblem. Up again: Ember. Super+Space closes the Palette, and
  closing puts the theme in use back, which is the loop's reset with its cause. About 12 seconds.
- **Poster:** Ember on the desktop with its row current.
- **Real strings:** Text Editor, notes.md, the clock, what is typed, each theme's title and line as
  `commands/palette/index` words them. The skies and row previews are the themes' own files
  (`themes/<name>/skies/default.jpg` and `sample.png`). Sizes follow `shell/Look/Style.qml`.
- **Compact (358):** the sky and the Core alone; no window, no kind label on the rows.

### Checked

- Both widths, full loop, `--gate` ends `rehearsal passed` at 1280 and 390.
- The theme change frame by frame: the new sky fades in over the old one, which stays whole.
- `tsc --noEmit` over `src/takumi.tsx`.

### Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- Between a dark and a light theme the window and the Core pass through grey for about 0.4 s, as
  the shell's own colour animation does.
- `film.mjs` reports `steps in its box` on the Core as it grows by its width and height (it is
  sized by layout, as the shell sizes it), and a `manual` line for the typed field.

## Enishi (`src/en-hero`, `src/en-today`)

Filmed with `film.mjs` (from the installed skill, `.agents/skills/stageshow/scripts/`) on the
Jekyll page, at 1280 and 390.

### Hero: the quick log

- **Gold copied:** `hero-demo` for keys as the beats and a row arriving that carries the rows below
  it; framed like the Kora hero (the window one gutter in from the top and left, off the right and
  bottom, on the page's ground). No cursor: the story is the keyboard's.
- **Story:** Enishi's Timeline on the Mac. ⌃⌥M opens the quick log low over the window, as macOS
  puts it; "coffee with Ada yesterday, follow up Friday: send the deck" is typed; Enishi reads it as
  Ada Lovelace, Yesterday and Friday: send the deck. Return logs it: Coffee with Ada arrives at the
  top of November with Ada's face and the follow-up, the count rolls from 4 to 5 and November's bar
  grows. Plays once and holds: a logged conversation isn't taken back. About 9 seconds.
- **Poster:** the logged row at the top of November, 5 conversations.
- **Real strings:** the sidebar, Timeline, the count line, the months, the sentence, the three
  readings, the new row and the two it pushes down. Notes, tags and October are lines.
- **Compact (358):** the window without its sidebar; the quick log across its foot, two lines tall
  from the start; no keycaps (no room above the window).

### Today on iPhone

- **Gold copied:** `phone-touch` (a phone pinned from the top, a tap that opens a screen and a loop
  that folds back), with iOS's push instead of `Expand`, as Enishi navigates.
- **Story:** Today, Thursday 19 November: three faces, two follow-ups, a reconnect. A tap on Ada's
  face pushes her page (role, last contact, Log, Email, Plan, her open follow-up); Back pops it,
  which is the loop's reset. About 8 seconds.
- **Poster:** Today.
- **Compact (358):** the same phone at 310 wide, a gutter from the top and both sides.

### Both

- Both follow the site's theme (the body's `data-theme`), through the kit's dark theme and Enishi's
  own tokens.

### Checked

- Both scenes, both widths, full play, `--states` and `--gate`; fallback stills (`hero.jpg`,
  `today.jpg`) are the reduced-motion posters at 2x.
- `tsc --noEmit` over `src/enishi.tsx`.
- The page's dark theme with the scenes running (in the browser, by eye).

### Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- `--gate` doesn't end `rehearsal passed`. What it still reports, on purpose:
  - **`kit override`** on the phone's status bar, island, screen and home indicator: the kit's own
    phone styles, bundled into one stylesheet with the scenes', as on the Message page.
  - **`uneven`** on the month bands: they run the column's full width, as Enishi draws them.
  - **`clipped`** while Today slides out under Ada's page during the push and back.
  - **`layout`** on the last entry, which runs off the window's foot with it.
  - **`jump`** on the quick log's text as each character is typed.

## SERA (`src/se-hero`, `src/se-apps`, `src/se-cards`, `src/se-changes`, `src/se-fleet`)

Filmed with `film.mjs` (from the installed skill, `.agents/skills/stageshow/scripts/`) on the
Jekyll page, at 1280 and 390. Every string a scene shows is checked against SERA's source and
docs: the bar's placeholders and "in Safari" (`SERABar.swift`), the steps as SERA Core words them
("Opened Notes", "Read 3 events", `NativeTools.swift`), the receipt (`AgentStore.swift`), the work
group's sentence (`ToolPresentation.swift`), the cards (`Views/Cards/`), the Changes panel
(`WorkbenchView.swift`) and the fleet card (`FleetCard.swift`). Sizes, radii and inks follow
`Theme.swift`. The halo is SERA's mark from `SeraLogo.swift`'s geometry. The app and file icons
are macOS's own, exported at 96 px; other icons are lucide, standing in for SF Symbols. The
people, files, events and code are made up.

All five scenes follow the site's theme (the body's `data-theme`).

### Hero: SERA Bar (`src/se-hero`)

- **Gold copied:** `raycast` (a launcher over an out-of-focus desktop, the menu bar as lines, keys
  as the beats, no cursor) for the structure, and `ai-chat` for the answer (Working, then the
  answer streaming in with its height, no sparkles and no purple). Framed as the page's other
  heroes are: the window behind is one gutter in from the top and left and runs off the right and
  the foot. A page with a warm picture across its top is open in it, so the bar's glass sits on the
  picture and its run card reaches down over the page's lines.
- **Story:** a desktop with a browser window. ⌥Space brings up SERA Bar, with "in Safari" beside
  the field. "Open Notes and tell me what’s on tomorrow" is typed; Return sends it and the bar
  grows its run card: the request, Opened Notes and Read 3 events (each with its app's icon), the
  answer written in word by word as its space opens, and the receipt, Done · 1.2s · SERA Core ·
  on-device. The halo turns while SERA works.
  ⌥Space again puts the bar away, which is the loop's reset, with its cause on screen. About 12
  seconds.
- **Poster:** the answered run card with its receipt.
- **Compact (358):** the desktop and the bar alone, a gutter from each side. The request is the
  shorter "What’s on tomorrow?", with one step, so what is typed fits the field; no "in Safari",
  New or Open in SERA.

### Using an app (`src/se-apps`)

Added 4 December 2026 with the page's rewrite. Strings from `ComputerOverlay.swift` ("SERA is
using Mail", Stop, "Press Escape twice to stop"), `ComputerUse.swift` and `OrbPopups.swift`
("Needs your yes", "Your OK?", "Let SERA press “Send” in Mail? This can’t be undone.", Approve,
Don’t). The pointer's outline is `PointerShape`'s. The captions are the agent's own note on each
step, so their words are examples. Mail's icon is macOS's own.

- **Gold copied:** `presence` (a name riding beside a cursor) for SERA's pointer and its caption,
  on the hero's desktop.
- **Story:** a reply is open in Mail. SERA's bar comes up and its pointer travels to the message,
  "Writing the reply", and the words are typed. The pointer goes to Send and stops: "Needs your
  yes", and the question opens. Your own pointer (the kit's) presses Approve and leaves; only then
  does SERA's press Send, which becomes Sent. The bar and pointer leave, the window goes, and the
  next reply is the loop's reset. About 14 seconds.
- **Poster:** the question open, SERA's pointer waiting on Send.
- **Compact (358 × 296):** no menu bar and no bar. The window is a gutter from the top and sides
  and runs off the foot, without its Subject line; the question sits over its lower part. The
  caption sits under the pointer, and to its left at Send.
- **Checked:** `--gate` ends `rehearsal passed` at 1280, at 390 and at 1280 `--dark`; the poster
  filmed `--still --reduced --pad 0` is `assets/img/sera/apps.jpg`; `tsc --noEmit` over
  `src/sera.tsx`; the page by eye at 1280 and 390.
- **Still reported, on purpose:** `near aligned` between the question and Approve's label, which
  sits inside its button; `jump` on the caret as each character is typed; `near-empty frames` at
  390 for a quarter second while the sent message leaves and the next opens.
- **Not checked:** no fresh-eye review by a second reader; smoothness frame by frame (the film is
  marked `inconclusive` for sampling gaps, as the hero's is); Safari and touch devices.
- `film.mjs` didn't exit after its report on this machine (Node 26), so it was run as its own
  child (`FILM_CHILD=1`) and stopped once the report was written.

### Cards (`src/se-cards`), Changes (`src/se-changes`), Fleet (`src/se-fleet`)

- **Gold copied:** `fade-crop` for all three (a window whole at the top and sides, fading out at
  its foot by a mask, over what continues), with `ai-cards` for a thread whose cards stay in it
  as the record, and `craft.md`'s rule for output that is the subject (a diff: real lines, short
  and few).
- **Stills.** Cards: one request, the sentence its steps fold into, and three cards (Notes, opened
  and running; tomorrow's events as time blocks, all three whole; Launch plan.rtf with where it
  lives, under the fade). Changes:
  the panel's tabs, Uncommitted changes with its totals, Downloader.swift open to its numbered
  diff. Fleet: the request (the user guide's own example), then the card: Fleet · Split · 3
  members, the done line, a member that reported PASS and two at work, Open Board and Stop All.
- **Compact (358):** the window keeps its size and runs off the right, as `fade-crop`'s does, so
  it keeps a window's shape; everything with words stays in the stage. Cards drops the request
  and the file card (the sentence becomes Opened Notes and checked 3 events); Changes shows three
  tabs; Fleet shows the card alone, without its foot.

### Checked

- `--gate` ends `rehearsal passed` for every scene at 1280 and 390 on the Jekyll page: the hero's
  full loop, its `--states` sheet and its reduced-motion poster, and each still. To let the gate
  tell the kit's CSS from the scenes', SERA's build writes them to two files (see the README);
  with one bundled file it reports `kit override` for the kit's own rules, as on the other pages.
- Reduced motion: the hero's poster, which is also the page's fallback still. The fallback stills
  (`assets/img/sera/hero.jpg`, `cards.jpg`, `changes.jpg`, `fleet.jpg`) were filmed from the page
  with `--still --reduced --pad 0`.
- The Jekyll page at 1280 and 390 in the light theme and at 1280 in the dark theme, with no
  horizontal scroll, no console errors and no failed requests.
- `tsc --noEmit` over `src/sera.tsx`.

### Review

A fresh-eye review (`references/review.md`) of the frames returned sixteen items. What changed:

- **Fleet's pane stopped well above its foot.** The stage now ends just under the card.
- **The hero's phone design was a third empty wallpaper.** The stage is 350 tall, not 420.
- **The hero's bar read as a search field in the page's banner,** which was the wallpaper's own
  blue. The page's picture is warm now and shorter, so the run card crosses from the picture onto
  the page; the page's lines stop short of the right, where the keycaps show.
- **The cards' fade ate the answer.** The events card comes second, whole, and the file card is
  the one under the fade.
- **The file's icon was a third party's PDF mark** (this Mac's default PDF app). The file is a
  rich text document with TextEdit's icon.
- **Changes at 390 faded its added lines.** The fade starts under them.
- The two stills about one conversation share its title; the fleet's done line fits one line.

What stands, with the reason:

- **"Working…" over "Working 0:01".** SERA's run card shows both: the answer's place and the
  footer's timer.
- **The fleet card is quiet next to the others.** It is as SERA draws it: grey facts, a green
  check for PASS, red only on Stop All.
- **The keycaps' look** is the kit's own.
- **The bar doesn't straddle the window's edge.** It sits where SERA puts it, centred near the
  top of the screen; the window behind keeps the page's one gutter.


### Not checked

- Touch devices and Safari; filmed in headless Chrome only.
- `film.mjs` marks the hero's loop `inconclusive` for sampling gaps in headless Chrome, not for a
  finding. The Mac was busy while filming, so frames came 60 to 300 ms apart: the summon, the
  run card's arrival, the answer opening and the dismiss were read from 500 ms sheets and one
  60 ms pass, not frame by frame at 40 ms. Worth one more look at speed on a quiet machine.
- The dark theme was checked by eye on the page, not through the gate.
- What `film.mjs` still reports on the hero, each looked at:
  - **`jump`** on the Return keycap (the kit's own keys) as it comes up.
  - **`settle snap`** on the run card's receipt, by a different amount each run (7, 23, 45px) and
    in some runs not at all. Two causes were found: a sampling gap while the kit's `Collapse`
    above carries the footer down, and the loop's reset, which puts the card back while the bar
    is hidden (320 ms after it has faded out). Neither showed in a frame.
  - **`near-empty frames`** at 390 for under half a second between ⌥Space putting the bar away and
    bringing it back: the desktop alone, which is the story.
- Cards: **`near aligned`** on the events' times, which are right-aligned in their column, as
  SERA draws them. Changes: **`near aligned`** between the window's title and the first tab.
- The orb has no scene: its look is a live particle render that can't be drawn honestly in CSS.
  The page describes it in words.
