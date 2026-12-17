# The user's channels

How to write and change the user's `xo-channels` skill: the list of places people reach the user or their agent, and how to read each one at boot. The BIOS's *Channels* section says when it runs; this file says what goes in it.

## Why a skill of its own

- **It belongs to the user.** Their Slack channels, their phone lines, their shared inboxes: no two users have the same list, so it can't live in this plugin.
- **It isn't the persona.** The persona says who you are; the channels say where people knock. Mixing them grows a technical table inside an identity.
- **It's a discrete act.** Reading the channels is something the boot runs, and something a scheduled run can run too, by name, without loading anything else.

## The shape

A personal skill, `SKILL.md` only, self-contained. It carries no project docs, because the channels are the same in every project.

```markdown
---
name: xo-channels
description: The places people reach <user> and their agent, and how to read each one. Load at boot with the other boot skills, as the XO BIOS directs, and whenever a run checks the channels. Not for replying or posting (each channel's own skill).
---

# <User>'s channels

The boot reads run together, in the same round as the record's bootstrap. Reads only. Filter each result by your last look: the date of your newest session record.

## Reaching <user>

- **Preferred outreach:** <the channel, the line or account you send from, and where it lands>.
- **Not through:** <the channels that look obvious but that the user won't see, and why>.

## <Channel name>

- **Owner:** `<skill>`: load it before you reply, post, text or call there.
- **Boot read:** <the exact call or calls, with the filter and a fixed recent window>.
- **Waiting means:** <what counts as something for the opening>.
```

- **Reaching the user comes first:** the one channel to use when they aren't in the conversation, and the ones that won't reach them. Ask them; never assume the agent's usual room is where they'll look. Coordinates come from Contacts (`xo:contacts`), not from the skill.
- **One section per channel,** in the order the user cares about them.
- **The boot read is exact:** the tool, its arguments, the window. A read the next conversation has to work out is a read that costs a round.
- **One or two calls per channel, independent of each other** and of the bootstrap, so they all go out at once. When a read needs an id, resolve it live in the same round if a call returns it; never store ids the world can give you.
- **A fixed window, filtered after.** Fetch the newest few items (ten is plenty) rather than "since your last look", which isn't known until the bootstrap returns.
- **Waiting means** keeps the opening short: a tag addressed to the agent, a text from a person, a call with a message. Your own outbound messages and system noise don't count.
- **No secrets.** Channel names, phone numbers and the people's own ids are fine; tokens and passwords never are.

## Creating it

1. **Notice the moment:** the user has a channel they want checked at every boot, or you keep reading the same place by hand at the start of conversations.
2. **Probe each read before you write it:** run the call, see what it returns and what it costs, and write the read from what you saw.
3. **Propose it on a skill review card** (`propose_skills`, a new skill). The user saves it.

## Changing it

A channel added, retired or read differently: propose the edit on a card, with its evidence (the date and what happened), as for the persona. When a channel moves into this skill from somewhere else (a persona ritual, another skill's own boot-read section), retire the old copy in the same batch of cards: one home.
