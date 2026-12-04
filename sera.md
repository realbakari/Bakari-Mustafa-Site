---
title: SERA
permalink: "/sera/"
layout: page
hide_title: true
full_width: true
comments: false
# The Download for Mac button links to site.data.sera.mac_download_url (_data/sera.yml).
excerpt: "Ask your Mac, and watch it get done. Press ⌥Space in any app, then say or type what you want. SERA uses your apps while you watch, and asks before anything that can’t be undone."
description: "SERA is an assistant for the Mac. Press Option-Space anywhere, then say or type what you want. Simple requests run on your Mac in about a second; bigger work goes to an agent you already use: Claude Code, Codex or Antigravity. It uses your apps while you watch and asks before anything that can’t be undone. For macOS 26 on Apple silicon."
image: "/assets/img/sera/icon-512.png"
---

<link rel="stylesheet" href="/assets/css/sera.css?v=3">
<link rel="stylesheet" href="/assets/js/sera/kit/stageshow.css?v=3">
<link rel="stylesheet" href="/assets/js/sera/stages.css?v=3">
<script src="/assets/js/sera/stages.js?v=3" defer></script>

<div class="sera">

<div class="sera-hero">
  <img class="sera-icon" src="/assets/img/sera/icon.png" alt="The SERA app icon: a white dot inside two open rings, one white and one blue, on black" width="104" height="104">
  <p class="sera-eyebrow">SERA for Mac</p>
  <h1>Ask your Mac.<br>Watch it get done.</h1>
  <p class="sera-lede">SERA lives on your Mac. Press <span class="sera-kbd">⌥Space</span> in any app, say or type what you want, and it does the work in front of you. It asks before anything that can’t be undone.</p>
  <div class="sera-actions">
    <a class="sera-button" href="{{ site.data.sera.mac_download_url }}">Download for Mac</a>
  </div>
  <p class="sera-meta"><span>For macOS {{ site.data.sera.minimum_macos }} or later</span> · <span>Apple silicon</span> · <span>Updates itself</span> · <a href="{{ site.data.sera.mac_releases_url }}">Release notes</a></p>
</div>

<div class="sera-stage sera-hero-stage" id="se-hero-stage" role="img" aria-label="SERA Bar on a Mac desktop. Option-Space brings up a floating glass bar over a browser window, with “in Safari” beside the field. The request “Open Notes and tell me what’s on tomorrow” is typed and sent. A card opens under the bar with two steps, each with its app’s icon: Opened Notes, and Read 3 events. Then the answer: Notes is open. Tomorrow you have three events: stand-up at 9:30, lunch with Ada at 12:30 and the design review at 3:00. The receipt reads Done, 1.2 seconds, SERA Core, on-device.">
  <img class="sera-stage-fallback" src="/assets/img/sera/hero.jpg" width="2000" height="1120" alt="">
</div>

<section class="sera-stack is-lead" id="features">
  <div class="sera-copy">
    <p class="sera-label">In your apps</p>
    <h2>It uses your apps, and you watch every step</h2>
    <p>Ask in plain words: “Reply to Ada in Mail: Friday works”. SERA’s own pointer travels to each thing before it acts, and a line beside it says what it’s doing. Your pointer stays yours.</p>
  </div>
  <ul class="sera-points">
    <li>Before Send, Pay or Delete it stops on the button and asks for your OK.</li>
    <li>It never types a password. The bar says “Over to you”, and it waits.</li>
    <li>It reads a window as text, and reads back what it typed to check the words are there.</li>
  </ul>
</section>

<div class="sera-stage sera-hero-stage sera-apps-stage" id="se-apps-stage" role="img" aria-label="SERA using Mail on a Mac desktop. A reply to Ada Okafor is open, with the subject Re: Friday review. A bar at the foot of the screen reads SERA is using Mail, with a Stop button. SERA’s own pointer, a white arrow with a warm light at its tip, travels to the message with the caption Writing the reply, and the words Friday works. 3:00 at the studio? are typed. The pointer then goes to the Send button and stops, with the caption Needs your yes, and a card asks: Your OK? Let SERA press Send in Mail? This can’t be undone. Approve, or Don’t. Your own pointer presses Approve, SERA’s pointer presses Send, and the message goes.">
  <img class="sera-stage-fallback" src="/assets/img/sera/apps.jpg" width="2000" height="1120" loading="lazy" alt="">
</div>

<section class="sera-row">
  <div class="sera-copy">
    <p class="sera-label">On your Mac</p>
    <h2>Simple things take about a second</h2>
    <p>Open an app, find a file, check tomorrow’s calendar, add a reminder, change a setting. SERA Core handles these on your Mac, with no agent and no network. Everything it does either only reads or can be undone.</p>
    <ul class="sera-points">
      <li>You get cards, not raw output: the app with its icon, the file and where it lives, the day’s events.</li>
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
    <p class="sera-label">In your code</p>
    <h2>Bigger work goes to an agent you already use</h2>
    <p>SERA drives Claude Code, Codex and Antigravity. Open a project, ask, and read what changed, file by file, before you keep any of it.</p>
    <ul class="sera-points">
      <li>A numbered diff for every file. Stage a file, or revert it.</li>
      <li>Undo a request, and the project’s files go back to how they were.</li>
      <li>Commit, push and open a pull request. Pushing always asks first.</li>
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
    <p class="sera-label">Fleets</p>
    <h2>Put several agents on one request</h2>
    <p>A fleet splits the work, races for the best result, or has it reviewed. You read the plan before anything starts.</p>
    <ul class="sera-points">
      <li>Each author works in its own copy of your folder, and a verifier checks the result.</li>
      <li>Nothing reaches your folder until you land it.</li>
    </ul>
  </div>
  <div class="sera-scene">
    <div class="sera-stage is-fleet" id="se-fleet-stage" role="img" aria-label="A fleet card in SERA, for the request “/fleet add retry and timeout options to the downloader, with tests”. Fleet, Split, 3 members, running for 2 minutes 14. Done when swift test passes with the new retry tests. The member retry, an author on Claude Code in its own copy, has reported PASS. The member timeout, another author, is running swift test. A verifier is working too. Below: Open Board, 9 posts, and Stop All.">
      <img class="sera-stage-fallback" src="/assets/img/sera/fleet.jpg" width="1040" height="852" loading="lazy" alt="">
    </div>
  </div>
</section>

<section class="sera-group">
  <div class="sera-copy">
    <p class="sera-label">Through the day</p>
    <h2>It does more than answer</h2>
  </div>
  <div class="sera-grid">
    <div><h3>Talk to it</h3><p>Press <span class="sera-kbd">⌃⌥Space</span>, say “Hey SERA”, or click the orb on your desktop. It answers out loud, in a voice that runs on your Mac.</p></div>
    <div><h3>It briefs you</h3><p>Say “Brief me” for today’s events, what’s due, and the work that finished since last time.</p></div>
    <div><h3>It works on a schedule</h3><p>Give a routine a request and a time. With no one there to ask, it leaves drafts and never sends, pays or deletes.</p></div>
    <div><h3>It remembers</h3><p>What you tell it to remember goes in one file that every agent reads. You can open it and edit it.</p></div>
    <div><h3>It plans first</h3><p>Turn on Plan First and the agent looks into the work and proposes a plan, changing nothing until you start it.</p></div>
    <div><h3>It’s where you already are</h3><p>Ask from the menu bar, Siri, Shortcuts, a desktop widget or Control Center.</p></div>
  </div>
</section>

<section class="sera-group">
  <div class="sera-copy">
    <p class="sera-label">You stay in charge</p>
    <h2>Nothing that matters happens without you</h2>
  </div>
  <div class="sera-guard">
    <div>
      <div class="sera-mini" aria-hidden="true">
        <div class="sera-mini-ask">
          <span class="sera-mini-tag">Your OK?</span>
          <span class="sera-mini-line">Let SERA press “Send” in Mail?</span>
          <span class="sera-mini-btns"><b>Approve</b><i>Don’t</i></span>
        </div>
      </div>
      <h3>It asks before what can’t be undone</h3>
      <p>Sending, paying, deleting and pushing wait for your yes. Stop is always in the bar, and pressing Escape twice stops it too.</p>
    </div>
    <div>
      <div class="sera-mini" aria-hidden="true">
        <div class="sera-mini-modes"><b>Ask first</b><i>Auto-edit</i><i>Full control</i></div>
      </div>
      <h3>You set how far it goes</h3>
      <p>Each conversation has a mode, and you choose which apps SERA may use. Recursive deletes, <code>sudo</code> and force-pushes are marked in red in every mode.</p>
    </div>
    <div>
      <div class="sera-mini" aria-hidden="true">
        <div class="sera-mini-receipt">Done · 0.9s · SERA Core · on-device</div>
      </div>
      <h3>It stays on your Mac</h3>
      <p>SERA Core, speech, the voice and the wake word run on your Mac. There are no analytics. A request reaches an agent’s provider only when that agent handles it, under your own account. <a href="/sera/privacy/">Privacy policy</a></p>
    </div>
  </div>
</section>

<section class="sera-get">
  <h2>Get SERA</h2>
  <p>A direct download for Macs with Apple silicon running macOS {{ site.data.sera.minimum_macos }} or later. SERA Core needs Apple Intelligence turned on. Bigger work needs one agent installed and signed in: Claude Code, Codex or Antigravity. <a href="/sera/support/">Support</a> has the steps.</p>
  <div class="sera-actions">
    <a class="sera-button" href="{{ site.data.sera.mac_download_url }}">Download for Mac</a>
  </div>
</section>

<p class="sera-credits">The scenes on this page are drawn from SERA’s interface. The people, files and events in them are made up. SERA is made by Bakari Mustafa. Claude Code, Codex and Antigravity are products of their own makers, which SERA runs when you have installed them.</p>

<nav class="sera-foot" aria-label="SERA pages">
  <a href="/sera/" aria-current="page">SERA</a>
  <a href="/sera/support/">Support</a>
  <a href="/sera/privacy/">Privacy</a>
  <a href="/legal/privacy/">Website privacy policy</a>
</nav>

</div>
