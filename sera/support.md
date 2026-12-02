---
title: SERA – Support
permalink: "/sera/support/"
layout: page
hide_title: true
comments: false
excerpt: "Help for SERA: what you need, installing agents, permissions, SERA Bar, the orb and voice, projects and changes, fleets, autonomy modes and common questions."
description: "Support for SERA, an assistant for the Mac. What you need, how to install and sign in to Claude Code, Codex or Antigravity, the permissions SERA asks for, how to use SERA Bar, the desktop orb and voice, projects, changes and undo, fleets and autonomy modes, with answers to common questions."
image: "/assets/img/sera/icon-512.png"
---

<link rel="stylesheet" href="/assets/css/sera.css?v=1">

<div class="sera sera-doc">

<div class="sera-doc-head">
  <p class="sera-crumb"><img src="/assets/img/sera/icon.png" alt="" width="28" height="28"><a href="/sera/">SERA</a> › Support</p>
  <h1>SERA Support</h1>
  <p class="sera-lede">How to set SERA up, how to ask it for things, and what to do when something doesn’t work. Can’t find what you need? Email <a href="mailto:{{ site.data.sera.support_email }}">{{ site.data.sera.support_email }}</a>.</p>
</div>

<nav class="sera-toc" aria-label="On this page">
  <h2>On this page</h2>
  <ol>
    <li><a href="#need">What you need</a></li>
    <li><a href="#install">Installing and updating</a></li>
    <li><a href="#agents">Agents</a></li>
    <li><a href="#permissions">Permissions</a></li>
    <li><a href="#bar">SERA Bar</a></li>
    <li><a href="#core">What runs on your Mac</a></li>
    <li><a href="#orb">The orb and voice</a></li>
    <li><a href="#projects">Projects and changes</a></li>
    <li><a href="#fleets">Fleets</a></li>
    <li><a href="#autonomy">Autonomy and approvals</a></li>
    <li><a href="#faq">Common questions</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</nav>

<div class="sera-prose" markdown="1">

## What you need {#need}

- **A Mac with Apple silicon running macOS {{ site.data.sera.minimum_macos }} or later.**
- **Apple Intelligence turned on**, if you want SERA Core, the part that handles simple requests on your Mac in about a second. Without it SERA still works: every request goes to an agent.
- **At least one agent installed and signed in.** SERA has no model of its own for bigger work. It drives the agent tools you already have: Claude Code, Codex or Antigravity.

Optional: **Git** for changes, undo, branches and commits; GitHub’s **`gh`** tool, signed in, to open pull requests; **Xcode**, so agents can build and run Apple projects.

## Installing and updating {#install}

[Download SERA]({{ site.data.sera.mac_download_url }}), open the disk image, drag SERA to your Applications folder and open it. You’ll see a halo in the menu bar, an orb in the bottom-right corner of your desktop, and the main window.

Turn on **Settings → General → Open SERA at login** so the shortcut, the wake word and `sera://` links work as soon as you sign in. If macOS asks, allow SERA in **System Settings → General → Login Items**.

SERA looks for a new version about once a day. When there is one, it shows you what’s new and offers to install it; if SERA is in the background, **Update to …** waits in the menu bar panel. Choose **SERA → Check for Updates…** to look straight away. In Settings you can turn automatic checks off, or have updates download and install on their own. Every version is listed in the [release notes]({{ site.data.sera.mac_releases_url }}).

## Agents {#agents}

Each agent is optional, but you need at least one.

| Agent | Install | Sign in |
|---|---|---|
| Claude Code | `curl -fsSL https://claude.ai/install.sh \| bash` | Run `claude` once |
| Codex | `npm install -g @openai/codex` | `codex login` |
| Antigravity | The Antigravity CLI, so that `agy` is on your `PATH` | Run `agy` once |

**Settings → Agents** shows each one with a green check, an orange mark if you’re signed out, or “Not installed”. After installing or signing in, press **Check Again**.

SERA looks for each tool on the same `PATH` you get in Terminal. If yours is somewhere else, copy the path from `which claude` (or `codex`, `agy`) into **Settings → Agents → Binary override**.

## Permissions {#permissions}

SERA asks for each permission the first time a feature needs it. You can say no; only that feature stops working. Change any of them in **System Settings → Privacy & Security**.

| Permission | When SERA asks | Why |
|---|---|---|
| Microphone and Speech Recognition | The first time you talk to SERA | To hear your request and turn it into text, on your Mac |
| Calendars and Reminders | The first briefing, or when you ask about your day | To read events and reminders, and add reminders |
| Contacts | When you ask for someone’s number or email | To look the person up |
| Automation | The first time SERA controls a given app | macOS asks once for each app |
| Notifications | The first alert | To show low battery, low disk, heat and memory alerts |
| Screen Recording | Only if you ask for a screenshot | macOS requires it |

If you said no by mistake, turn the permission on for SERA in System Settings, then quit SERA from the menu bar and open it again.

## SERA Bar {#bar}

Press **⌥Space** in any app, type your request and press Return. Press **⌃⌥Space** to talk instead. The bar grows into a card that shows the steps, the answer and a receipt such as `Done · 14s · Claude Code`.

- A chip such as **in Safari** shows the app you were using. SERA tells the agent, so “summarise this page” makes sense.
- For five minutes, anything you type continues the same conversation. Press **New** to start fresh.
- Press **Esc**, press ⌥Space again or click outside to close the bar. The work keeps going; find it under **Recent** in the menu bar or in the main window.
- **Open in SERA** (⌘↩) opens the full conversation.

## What runs on your Mac {#core}

SERA Core looks at each new request first. A simple Mac action or a short answer is handled on your Mac, without an agent. Anything else is handed to your agent, and a line says so.

SERA Core can open, switch to, hide and quit apps; change the volume, Dark Mode and Wi-Fi; find, open, reveal, zip and trash files; open and read web pages; control Music; read and write the clipboard; add reminders, read today’s and tomorrow’s calendar, create notes and look up contacts; run your Shortcuts; take a screenshot; and remember a fact.

All of these can be undone or only read: apps can be reopened, files go to the Trash, and settings can be switched back.

## The orb and voice {#orb}

- **Click** the orb to talk. **Double-click** it to type. **Drag** it to move it. **Right-click** it for its menu, including **Size** and **Hide from Desktop**.
- SERA sends your request about a second and a half after you stop speaking.
- With **Talk back** on, it answers out loud and listens for a follow-up. Say “thanks” or stay quiet to finish. Say “stop” or just start talking to interrupt it.
- The natural voice downloads once, about 400 MB, the first time SERA speaks. Until it’s ready, SERA uses the system voice. Choose a voice in **Settings → Voice**.
- Turn on **Settings → Voice → Listen for “Hey SERA”** to use the wake word. The microphone then stays open, macOS shows its microphone indicator, and battery use goes up.

Speech recognition is set up for US English.

## Projects and changes {#projects}

Add a project with **⌘O**, or drag a folder onto the window. Ask the agent to make a change, then press **⌘D** to see what changed.

- **Changes (⌘D):** uncommitted changes, everything on the branch, or one request. Each file opens to a numbered diff. Stage a file for the next commit, or revert it.
- **Undo From Here:** hover one of your messages to take that request and everything after it out of the conversation and, if you choose, put the project’s files back.
- **Commit (⇧⌘C), push and pull request:** **Write for Me** drafts the message from the diff. Pushing always asks first, naming the branch and the remote.
- **Files (⇧⌘E), Terminal (⌃`), Browser (⇧⌘B) and Device (⇧⌘D):** browse and mention files, run the project’s scripts, preview the site you’re building, and build and run an Apple project in the iOS Simulator.

Undo uses hidden snapshots inside the project’s git repository; your branch and staging area aren’t touched. A folder that isn’t a repository gets a **Start Tracking This Folder** button.

The Terminal panel runs commands; it isn’t a full terminal. Full-screen programs such as `vim` and `less` don’t work in it.

## Fleets {#fleets}

Start a message with `/fleet`, or choose **+ → Send to a Fleet**. The conversation’s agent writes a plan: the shape (split, race or review), one sentence that is true when the work is done, and the members with their roles and briefs. Change anything, then press **Start Fleet**.

- Authors that work at the same time each get their own copy of the folder. Nothing reaches your folder until you press **Land All** or **Apply**.
- **Open Board** shows everything the fleet has said. Post with `@name` to wake a member; a post with no name goes to the coordinator.
- A fleet has up to 6 members by default, and 3 work at once. Change the limit in **Settings → Agents**.
- **Stop All** stops every member. **Resume** carries on.

## Autonomy and approvals {#autonomy}

Each conversation has a mode, set from the toolbar, with a default in **Settings → General**.

- **Ask first:** every action the agent wants permission for is asked in SERA.
- **Auto-edit:** file edits go through; commands are asked.
- **Full control:** routine actions run without asking. Each agent’s own safety check stops for risky ones, and those are shown to you.

SERA’s danger check shows an approval as a red card with the reason, in every mode, for things like recursive deletes, `sudo`, erasing a disk, running a downloaded script, force-pushes and `git reset --hard`.

**Return** allows and **Esc** denies. Approvals appear in the conversation, in SERA Bar, under the orb and in the menu bar.

## Common questions {#faq}

<details markdown="1">
<summary>Nothing happens when I press ⌥Space.</summary>

Another app may already use that shortcut; launchers often do. Change or quit the other app’s shortcut. Also check that SERA is running: its halo is in the menu bar.
</details>

<details markdown="1">
<summary>SERA says an agent isn’t installed, or isn’t signed in.</summary>

Install it or sign in as shown under [Agents](#agents), check it works in Terminal (`claude --version`, `codex --version` or `agy --version`), then click **Check Again** in **Settings → Agents** and **Retry** on the error.
</details>

<details markdown="1">
<summary>Does SERA work without Apple Intelligence?</summary>

Yes. SERA Core needs it; without it, every request goes to your agent.
</details>

<details markdown="1">
<summary>Does SERA include its own AI model or a subscription?</summary>

No. Simple requests use Apple’s on-device model. Bigger work uses the agents you’ve installed, under your own account with each provider.
</details>

<details markdown="1">
<summary>The orb is missing.</summary>

Check **Settings → General → Show SERA on the desktop**. The orb sits on the desktop, below your windows: hide your windows to see it, or turn on **Keep above windows**.
</details>

<details markdown="1">
<summary>“Hey SERA” doesn’t respond.</summary>

Turn on **Settings → Voice → Listen for “Hey SERA”** and allow the microphone and speech recognition. SERA doesn’t listen for the wake word while it’s speaking or handling a request.
</details>

<details markdown="1">
<summary>The natural voice doesn’t load.</summary>

The first download needs the internet and about 400 MB of free space. To start again, quit SERA, delete `~/.cache/fluidaudio` and open SERA.
</details>

<details markdown="1">
<summary>A push fails, or Pull Request… doesn’t appear.</summary>

SERA never asks for passwords. Set up access once in Terminal (an SSH key, or `gh auth setup-git`), check that `git push` works there, then push again. **Pull Request…** needs a GitHub remote, a branch with commits, and `gh` installed and signed in.
</details>

<details markdown="1">
<summary>A link filled in the bar with text I didn’t write.</summary>

That’s by design: a `sera://` link can only fill in the field. Read it, change it or delete it. Nothing runs until you press Return.
</details>

<details markdown="1">
<summary>How do I remove everything SERA stores?</summary>

Quit SERA and delete `~/Library/Application Support/SERA` and `~/.cache/fluidaudio`. See the [privacy policy](/sera/privacy/#where) for what each holds.
</details>

## Contact {#contact}

For help, bug reports or ideas, email [{{ site.data.sera.support_email }}](mailto:{{ site.data.sera.support_email }}). Please include your Mac model, your macOS version, the agent you were using and what happened. Leave out anything private from your conversations.

</div>

<nav class="sera-foot" aria-label="SERA pages">
  <a href="/sera/">SERA</a>
  <a href="/sera/support/" aria-current="page">Support</a>
  <a href="/sera/privacy/">Privacy</a>
  <a href="/legal/privacy/">Website privacy policy</a>
</nav>

</div>
