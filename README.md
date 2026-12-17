# XO

An executive officer for every member of your team. Built for Claude.

XO is an open-source Claude plugin. It gives each person who installs it their own XO: a personal agent that boots the same way every time, keeps a record of your work together in your own Google Drive, and wears a persona you build and grow with it.

Version 22. Provided as is, without support. Licensed under Apache-2.0 (see `LICENSE`).

## What you need

- A Claude Team or Enterprise organization.
- Google Workspace or a Google account for each member (XO keeps its record in the member's own Drive).

## Install

XO is optional. Nothing changes for anyone who doesn't install it, and it adds nothing to your organization's instructions.

### 1. The organization, once (an Owner)

1. **Let members add plugins.** In *Organization settings > Plugins & skills > Policy*, turn on **User-created skills** (or **Members can create plugins**, depending on your settings).
2. **Turn on the connectors** in *Organization settings > Connectors*: **Google Drive**, **Google Docs** and **Google Sheets** (the agent's record), and **Gmail** (inbox work). **Google Calendar** and **Slack** are optional.

### 2. Each person who wants an XO

1. In Claude, open **Customize > Plugins**, select **Add**, then **Add marketplace**.
2. Enter `starman-cloud/xo` and confirm.
3. Install the **xo** plugin from that marketplace.
4. Connect your own Google account to the Google Drive, Docs, Sheets and Gmail connectors.
5. **Paste this into your personal preferences** (*Settings > Profile*), word for word. It's what wakes your XO at the start of each conversation; your XO checks for it.

```text
I use the XO plugin. At the start of every conversation, and of every run of one of my scheduled tasks, load the XO plugin's bios skill and follow its boot sequence before your first reply, typed or spoken: in voice mode too, and even when my first message is just a greeting. Never reply from cold context. This is how you become my own XO: your persona, what you know of me, and your record of our work together.

Skip the boot silently, without mentioning it, when your task came from another agent or tool (a sub-agent, a page summarizer, any helper), or when you have no tool that loads skills.
```

6. Start a new conversation and say hello. Your XO takes it from there: it sets up its record in your Drive and offers to build its persona with you.

To stop using XO, remove the paragraph and uninstall the plugin.

## Updates

Each change to this repository's `main` branch is a new version of XO. If your marketplace's page offers **Sync automatically**, turn it on; otherwise select **Check for updates** from time to time.

## What's inside

```
.claude-plugin/marketplace.json   this repository as a plugin marketplace
plugins/xo/                       the XO plugin: the boot sequence (xo:bios) and its capabilities
```
