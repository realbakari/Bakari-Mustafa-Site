---
title: SERA
permalink: "/sera/"
layout: page
hide_title: true
full_width: true
comments: false
# The Download for Mac button links to site.data.sera.mac_download_url (_data/sera.yml).
excerpt: "An assistant that lives on your Mac. Press ⌥Space anywhere, then say or type what you want. Simple things run on your Mac in about a second; bigger work goes to Claude Code, Codex or Antigravity."
description: "SERA is an assistant for the Mac. Press Option-Space anywhere, then say or type what you want. Simple requests run on your Mac in about a second; bigger work goes to an agent you already use: Claude Code, Codex or Antigravity. With a desktop orb you can talk to, cards that show what was touched, a full development workflow and fleets of agents. For macOS 26 on Apple silicon."
image: "/assets/img/sera/icon-512.png"
---

<link rel="stylesheet" href="/assets/css/sera.css?v=1">
<link rel="stylesheet" href="/assets/js/sera/kit/stageshow.css?v=1">
<link rel="stylesheet" href="/assets/js/sera/stages.css?v=1">
<script src="/assets/js/sera/stages.js?v=1" defer></script>

<div class="sera">

<div class="sera-hero">
  <img class="sera-icon" src="/assets/img/sera/icon.png" alt="The SERA app icon: a white dot inside two open rings, one white and one blue, on black" width="104" height="104">
  <p class="sera-eyebrow">For Mac</p>
  <h1>SERA</h1>
  <p class="sera-lede">An assistant that lives on your Mac. Press <span class="sera-kbd">⌥Space</span> anywhere, then say or type what you want, and SERA gets it done.</p>
  <div class="sera-actions">
    <a class="sera-button" href="{{ site.data.sera.mac_download_url }}">Download for Mac</a>
  </div>
  <p class="sera-meta"><span>For macOS {{ site.data.sera.minimum_macos }} or later</span> · <span>Apple silicon</span> · <span>Updates itself</span> · <a href="{{ site.data.sera.mac_releases_url }}">Release notes</a></p>
</div>

<div class="sera-stage sera-hero-stage" id="se-hero-stage" role="img" aria-label="SERA Bar on a Mac desktop. Option-Space brings up a floating glass bar over a browser window, with “in Safari” beside the field. The request “Open Notes and tell me what’s on tomorrow” is typed and sent. A card opens under the bar with two steps, each with its app’s icon: Opened Notes, and Read 3 events. Then the answer: Notes is open. Tomorrow you have three events: stand-up at 9:30, lunch with Ada at 12:30 and the design review at 3:00. The receipt reads Done, 1.2 seconds, SERA Core, on-device.">
  <img class="sera-stage-fallback" src="/assets/img/sera/hero.jpg" width="2000" height="1120" alt="">
</div>

<section class="sera-stack" id="features">
  <div class="sera-copy">
    <h2>On your Mac, wherever you are</h2>
    <p>SERA Bar is a floating glass bar that appears over whatever you’re doing. It knows which app you’re in, shows the work as it happens, and never takes you away from your app. Close it and the work keeps going.</p>
  </div>
  <ul class="sera-points">
    <li>Press <span class="sera-kbd">⌥Space</span> to type, or <span class="sera-kbd">⌃⌥Space</span> to talk.</li>
    <li>Say “Hey SERA”, if you turn the wake word on.</li>
    <li>Ask from the menu bar, a desktop widget, Control Center or Siri.</li>
    <li>Follow-ups within five minutes continue the same request.</li>
  </ul>
</section>

<section class="sera-row">
  <div class="sera-copy">
    <h2>It works your Mac, and shows you what it touched</h2>
    <p>Simple requests are handled by SERA Core, on your Mac, in about a second: open an app, find a file, check tomorrow’s calendar, add a reminder, change a setting. Everything it does can be undone or only reads.</p>
    <ul class="sera-points">
      <li>Apps, files, calendar, reminders, notes, contacts, music, Shortcuts, the clipboard and system settings.</li>
      <li>The conversation shows cards, not raw output: the real app with its icon, the file and where it lives, the day’s events.</li>
      <li>Each card has the buttons that make sense for it, like Open, Reveal and Mention.</li>
      <li>The receipt says who handled it: “Done · 0.9s · SERA Core · on-device”.</li>
    </ul>
  </div>
  <div class="sera-scene">
    <div class="sera-stage is-cards" id="se-cards-stage" role="img" aria-label="A conversation in SERA. The request “Open Notes, show me tomorrow and find the launch plan” is followed by one line, Opened Notes, checked 3 events and looked at Launch plan.rtf, and three cards: Notes with its icon, opened and running, with Show and Quit; tomorrow, Friday 4 December, with Stand-up at 9:30, Lunch with Ada at 12:30 and Design review at 3:00; and Launch plan.rtf, a document in Documents, with Open, Reveal and Mention.">
      <img class="sera-stage-fallback" src="/assets/img/sera/cards.jpg" width="1040" height="960" loading="lazy" alt="">
    </div>
  </div>
</section>

<section class="sera-row is-flipped">
  <div class="sera-copy">
    <h2>Bigger work goes to an agent</h2>
    <p>SERA drives the coding agents you already have: Claude Code, Codex and Antigravity. Open a project, ask, and read exactly what changed, file by file, before you keep any of it.</p>
    <ul class="sera-points">
      <li>Changes: a numbered diff for every file, for one request or the whole branch. Stage a file, or revert it.</li>
      <li>Undo a request, and put the project’s files back to how they were before it.</li>
      <li>Commit, push and open a pull request. Pushing always asks first.</li>
      <li>A terminal, a file browser, a preview of the site you’re building, and the iOS Simulator for Apple projects.</li>
    </ul>
  </div>
  <div class="sera-scene">
    <div class="sera-stage is-changes" id="se-changes-stage" role="img" aria-label="The Changes panel in SERA, on a conversation called Retry and timeout. Uncommitted changes: 44 lines added, 2 removed. Downloader.swift is open to its diff: two lines removed in red and four added in green, setting a timeout and wrapping the request in a retry. Below it, a new file, RetryTests.swift, with 38 lines added.">
      <img class="sera-stage-fallback" src="/assets/img/sera/changes.jpg" width="1040" height="880" loading="lazy" alt="">
    </div>
  </div>
</section>

<section class="sera-row">
  <div class="sera-copy">
    <h2>Fleets: several agents, one request</h2>
    <p>For work that splits into pieces, a fleet puts several agents on the same request at once. The conversation’s agent plans who does what, and you review the plan before anything starts.</p>
    <ul class="sera-points">
      <li>Split the work, race for the best result, or have it reviewed.</li>
      <li>Authors each work in their own copy of your folder, and a verifier checks what they did.</li>
      <li>Members talk on one shared board, which you can read and post to.</li>
      <li>Nothing reaches your folder until you land it.</li>
    </ul>
  </div>
  <div class="sera-scene">
    <div class="sera-stage is-fleet" id="se-fleet-stage" role="img" aria-label="A fleet card in SERA, for the request “/fleet add retry and timeout options to the downloader, with tests”. Fleet, Split, 3 members, running for 2 minutes 14. Done when swift test passes with the new retry tests. The member retry, an author on Claude Code in its own copy, has reported PASS. The member timeout, another author, is running swift test. A verifier is working too. Below: Open Board, 9 posts, and Stop All.">
      <img class="sera-stage-fallback" src="/assets/img/sera/fleet.jpg" width="1040" height="852" loading="lazy" alt="">
    </div>
  </div>
</section>

<div class="sera-pair">
  <section class="sera-copy">
    <h2>An orb you can talk to</h2>
    <p>SERA can sit on your desktop as an orb, just above the wallpaper. Click it and talk. It answers out loud in a natural voice that runs on your Mac, shows what it’s doing in a caption underneath, and listens for your follow-up.</p>
  </section>
  <section class="sera-copy">
    <h2>You decide how much it may do</h2>
    <p>Each conversation has an autonomy mode: Ask first, Auto-edit or Full control. In Full control, routine actions run without asking and each agent’s own safety check stops for risky ones. SERA’s danger check marks things like recursive deletes, <code>sudo</code> and force-pushes in red, in every mode.</p>
  </section>
</div>

<section class="sera-group">
  <div class="sera-copy"><h2>Also in SERA</h2></div>
  <div class="sera-grid">
    <div><h3>Brief me</h3><p>A briefing built on your Mac from your calendar, your reminders, your Mac’s state and the work that finished since the last one.</p></div>
    <div><h3>Plan first</h3><p>The agent investigates and proposes a plan without changing anything. You start it, or keep planning.</p></div>
    <div><h3>Memory</h3><p>A file of lasting facts that every agent sees, which you can read and edit in Settings.</p></div>
    <div><h3>Siri, widgets and links</h3><p>“Ask SERA” in Siri and Shortcuts, a desktop widget, Control Center controls, and <code>sera://</code> links that can fill in the bar but never send.</p></div>
    <div><h3>Models and effort</h3><p>Choose the model and effort for each conversation from the list the agent reports, and see how full its context is.</p></div>
    <div><h3>Hand off</h3><p>Continue a conversation in a copy, or with another agent, which is handed a digest of the work so far.</p></div>
    <div><h3>Alerts</h3><p>A notification when memory is critically short, the Mac is hot, or the battery or disk is low, each with an Ask SERA action.</p></div>
    <div><h3>Separate branch folders</h3><p>Check the project out again in its own folder on a new branch, so the work can’t collide with yours.</p></div>
    <div><h3>Review comments</h3><p>Click a line in a diff, write a comment, and it goes along with your next message.</p></div>
  </div>
</section>

<div class="sera-closing">
  <section>
    <h2>Local first</h2>
    <p>SERA Core, speech recognition, the voice and the wake word run on your Mac. Conversations and memory are kept on your Mac, there are no analytics, and nothing is sent to SERA’s developer.</p>
    <p>A request goes to an agent’s provider only when that agent handles it, under your own account with them. The details are in the <a href="/sera/privacy/">privacy policy</a>.</p>
  </section>
  <section>
    <h2>Getting SERA</h2>
    <p>SERA is a <a href="{{ site.data.sera.mac_download_url }}">direct download</a> for Macs with Apple silicon running macOS {{ site.data.sera.minimum_macos }} or later, and it checks for its own updates. SERA Core needs Apple Intelligence turned on; without it, every request goes to an agent.</p>
    <p>For bigger work you need at least one agent installed and signed in: Claude Code, Codex or Antigravity. <a href="/sera/support/">Support</a> has the steps.</p>
  </section>
</div>

<p class="sera-credits">The scenes on this page are drawn from SERA’s interface. The people, files and events in them are made up. SERA is made by Bakari Mustafa. Claude Code, Codex and Antigravity are products of their own makers, which SERA runs when you have installed them.</p>

<nav class="sera-foot" aria-label="SERA pages">
  <a href="/sera/" aria-current="page">SERA</a>
  <a href="/sera/support/">Support</a>
  <a href="/sera/privacy/">Privacy</a>
  <a href="/legal/privacy/">Website privacy policy</a>
</nav>

</div>
