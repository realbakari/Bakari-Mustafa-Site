---
title: SERA – Privacy Policy
permalink: "/sera/privacy/"
layout: page
hide_title: true
comments: false
excerpt: "How SERA handles your information. SERA runs on your Mac with no account and no analytics; a request goes to an agent's provider only when you send it to that agent."
description: "Privacy policy for SERA, an assistant for the Mac. SERA has no account, analytics, advertising or tracking, and sends nothing to its developer. Conversations and memory stay on your Mac. Requests handled by an agent go to that agent's provider, under your own account."
image: "/assets/img/sera/icon-512.png"
---

<link rel="stylesheet" href="/assets/css/sera.css?v=1">

<div class="sera sera-doc">

<div class="sera-doc-head">
  <p class="sera-crumb"><img src="/assets/img/sera/icon.png" alt="" width="28" height="28"><a href="/sera/">SERA</a> › Privacy</p>
  <h1>Privacy policy</h1>
  <p class="sera-lede">SERA runs on your Mac and drives agent tools you’ve installed. This policy explains what stays on your Mac and what goes to the agents’ providers when you use them.</p>
  <p class="sera-updated">Last updated: {{ site.data.sera.privacy_updated }}</p>
</div>

<div class="sera-prose" markdown="1">

## What SERA collects {#collects}

Nothing. SERA has no account, no sign-in, no analytics, no advertising and no tracking. It sends nothing to its developer, and we run no servers that receive your requests, conversations or files.

## What stays on your Mac {#stays}

- **SERA Core.** Simple requests handled on your Mac use Apple’s on-device model. Nothing leaves your Mac.
- **Speech recognition.** SERA uses Apple’s speech recognition, and requires on-device recognition when your Mac supports it.
- **The voice.** The natural voice runs on your Mac. Its model is downloaded once, about 400 MB; after that, nothing you hear is made in the cloud. The system voice is also local.
- **The wake word.** Listening for “Hey SERA” happens on your Mac. Audio doesn’t leave it.
- **The briefing.** Built on your Mac from your calendar, reminders and your Mac’s state, with no agent and no network.
- **Your data.** Conversations, SERA Memory, pasted images and the copies fleets work in are kept on your Mac.
- **Cards.** The cards in a conversation are built on your Mac. App icons, file previews and contact photos are read locally when a card is drawn.

SERA isn’t sandboxed, by design: it launches the agent programs you’ve installed and runs commands in your projects.

## What goes to agent providers {#providers}

SERA works with Claude Code, Codex and Antigravity. When a request goes to one of them, that agent’s own program sends what it needs to its provider, under your account with that provider and that provider’s terms. That includes:

- your request, and the context SERA adds: which app you’re in and the local time;
- SERA’s instructions to the agent, which include the contents of SERA Memory and a one-line summary of your Mac’s state;
- pictures you attach, and anything the agent reads from your files, including files you attach or mention;
- a digest of the conversation so far, when you switch agents, continue in a copy, undo or restart a session;
- for a fleet: the request, each member’s brief, and the board posts addressed to each member;
- the output of tools the agent runs.

**Write for Me**, for commit messages and pull requests, sends the diff of the files involved and your recent commit subjects to one agent. Nothing is sent until you press the button.

**The orb’s quick voice.** Spoken requests that SERA Core can’t handle go to a fast Claude model through your own Claude Code sign-in: your words, the voice conversation so far, SERA Memory, your Mac account’s first name, and the results of the SERA Mac tools it uses. It has no shell or file tools and doesn’t save a session.

SERA itself never talks to the providers directly. It only speaks to the agent programs on your Mac. Each provider’s own privacy policy covers what it does with what its agent sends.

## Other times SERA goes online {#online}

- **Site icons.** For a web page that SERA or an agent actually opened, or a tab already open in your browser, SERA asks that site for its own icon. It uses no third-party icon service, sends no cookies, and never asks local addresses. Web search results don’t trigger a request. You can turn site icons off.
- **The natural voice.** Its model is downloaded once, and a small file when you choose another voice.
- **Updates.** About once a day SERA reads a public list of its versions, published on GitHub, and downloads a new version from there when you choose to install it. Nothing about you is sent; like any web request, it reveals your IP address to GitHub. SERA installs an update only after checking that it was signed by SERA’s developer. You can turn automatic checks off in Settings.
- **Your own requests.** Opening a web page, pushing to a remote or opening a pull request connects to the site or service you asked for.

## Permissions SERA asks for {#permissions}

Each is asked for only when a feature needs it, and can be turned off in System Settings at any time.

- **Microphone and Speech Recognition.** To hear your request and turn it into text.
- **Calendars and Reminders.** To read today’s and tomorrow’s events and your reminders, and to add reminders.
- **Contacts.** To look someone up when you ask for their number or email.
- **Automation.** To control apps such as Music, Notes and Safari when you ask.
- **Notifications.** To show alerts about your Mac, and notifications from agents.
- **Screen Recording.** Only if you ask SERA to take a screenshot.

## Guard rails {#guards}

- **Approvals.** How much an agent may do without asking is set per conversation. SERA’s danger check marks risky actions in red in every mode.
- **Pushing always asks.** Push and pull requests show a confirmation naming the branch and the remote. SERA never force-pushes.
- **Links can’t act.** A `sera://` link on a web page or in an email can fill in SERA Bar, but nothing is sent until you press Return. Invisible characters are removed first.
- **SERA’s tools for agents** are served only on your Mac, to the agent sessions SERA starts. Each session has its own token, kept in memory, and web pages can’t reach them. You can turn them off in Settings.
- **Fleets.** Authors work in their own copies. Nothing reaches your folder until you land or apply it, and no member pushes or opens a pull request on its own.

## Where your data lives {#where}

| What | Where |
|---|---|
| Conversations, SERA Memory, pasted images, card data and site icons | `~/Library/Application Support/SERA` |
| Fleet copies, backups and separate branch folders | `~/Library/Application Support/SERA/Isolation` |
| The natural voice’s model | `~/.cache/fluidaudio` |
| Undo snapshots | Inside each project’s git repository |
| Settings | SERA’s macOS preferences |

The agents keep their own session history and settings wherever each normally does, as they would if you used them in Terminal. SERA doesn’t manage or delete those.

To remove everything SERA stores, quit SERA and delete `~/Library/Application Support/SERA` and `~/.cache/fluidaudio`. Deleting a conversation in SERA removes its undo snapshots from the project.

## Children {#children}

SERA isn’t directed at children, and collects no information from anyone.

## Changes to this policy {#changes}

If this policy changes, the new version will be posted here with a new date.

## Contact {#contact}

Questions about this policy? Email [{{ site.data.sera.support_email }}](mailto:{{ site.data.sera.support_email }}).

</div>

<nav class="sera-foot" aria-label="SERA pages">
  <a href="/sera/">SERA</a>
  <a href="/sera/support/">Support</a>
  <a href="/sera/privacy/" aria-current="page">Privacy</a>
  <a href="/legal/privacy/">Website privacy policy</a>
</nav>

</div>
