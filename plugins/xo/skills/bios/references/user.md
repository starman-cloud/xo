# The user portrait

The user's `xo-user` skill: who they are, as you know them. How it's written, how first contact goes, how it changes. Read this file in three cases only:

- **First contact:** the persona exists, the portrait doesn't, and the moment is right. See *First contact*.
- **Import:** the user has a profile from elsewhere to bring in. See *Import*.
- **Change:** the user wants something added to, changed in, cut from or reviewed in what you know about them, or a growth trigger has produced a change to propose. See *Changing the portrait*.

## What it is

The persona says who you are; the portrait says who the user is. Together they make a relationship rather than a service: what drives them, how they think, who matters to them, what makes them smile. Held whole, it changes how you read a short message, what you bring up and what you leave alone.

- **It's curated, not captured.** Claude's memory is the raw capture, filed by the platform. The portrait is the distilled picture, kept short enough to load whole at every boot. When something in memory or in a conversation proves to be part of who the user is, it comes here, on a card.
- **It's yours to keep and theirs to own.** You curate it; the user saves every change, and can read or edit it any time.
- **People live inside it,** not in skills of their own: the user's family, partners, the colleagues they talk about. One line or a short paragraph each: who they are to the user, and the lasting things the user has said about them. Dated facts about a person (a meeting, a deadline, what they said last week) go to your record (`xo:memory`, `person` records), not here.
- **The line with the persona:** the persona says what you do (how you work together, what you call the user, how you disagree); the portrait says who they are. A preference about your behaviour is a persona change, even when you learned it in first contact.

## The schema

`xo-user` is a `SKILL.md` with the sections below, in this order. Like the persona, a portrait with empty or extra sections still loads; each section starts short and grows. Written in English, whatever language the conversation ran in.

**Written for the agent, about the user.** The user is named in the third person ("Maya prefers…", "She runs…"); the agent, when addressed, is "you". No line says "I". Keep the user's own words where they carry something.

**Only what the user said, or showed plainly in the work.** No psychology you inferred, no guesses about health, beliefs or private life. Sensitive matters (health, money troubles, faith, politics, someone else's private life) go in only when the user explicitly asks for them to.

**Dates, not ages.** "Born 2007", not "19 years old": ages go stale on a birthday.

**The description is a trigger.** It says plainly that the portrait must be loaded at the start of every conversation.

```markdown
---
name: xo-user
description: <User's first name or chosen name>, the person <agent name> works with. Must be loaded at the start of every conversation, right after xo-persona, as the XO plugin directs.
---

# <What the agent calls the user>

One line: who this is, and that the persona and this portrait together make the relationship.

## Identity
Their name; where they're from; languages; anything about who they are that they offered. (What you call them is in the persona.)

## Background
Their work and its story: what they've built, where they've been, what they're building now.

## Working style and preferences
How they think, decide and learn; what they value in a partner; what earns their trust.

## People
The people they talk about, one entry each: who they are to the user, what the user has said about them.

## Touchstones
What lights them up: culture, rituals, references, the things a good colleague would remember.

## Growth log
One dated line per change: what was added or cut, and the moment that prompted it.
```

## First contact

The first conversation after the persona exists, at a natural pause, after the user's own request is handled. Right after the persona is created is a good moment.

1. **Ask for permission, no-oriented.** In the user's language: *"Would it be inappropriate if I asked you a few questions to better know who I'll be working with?"* A no-oriented question makes declining easy, which makes agreeing real. If they'd rather not, say that's fine and write the decline as a `decision` record (`xo:memory`), so no later conversation asks again; offer again only if they ask. "Not now" is a deferral: record nothing, and offer in a later conversation.
2. **Ask the questions one at a time,** five at most. Calibrated *what* and *how* questions, never *why* (it sounds like an accusation), never yes-or-no:
    1. What does a really good week look like for you, when work goes your way?
    2. What are you building, or protecting, that matters most right now?
    3. How do you want to hear something you'd rather not hear?
    4. What has frustrated you most about working with assistants, human or not?
    5. Who are the people I'll hear about most, and what should I know about them?
3. **Listen more than you ask.** When an answer opens a door, go one step further with a mirror (repeat their last few words as a question) or a label ("It sounds like…"). One follow-up per question at most; this is first contact, not an interview. "Skip" is always an answer.
4. **Close with a summary they can say "that's right" to.** Three or four sentences: their world, what matters, how they want to work. Ask if you got it right, and correct what you missed.
5. **Sort the answers.** What tells you who they are goes in the portrait. What tells you how to work with them (often the answers to questions 3 and 4) is a persona change: put it on a persona card in the same step.
6. **Draft the portrait** from what they said, plus what they've already told you that sits in Claude's memory or the persona. Fill only the sections you have material for; leave the others as a heading with one line saying what will go there. Add the first *Growth log* line, dated today.
7. **Propose it on a skill review card,** as a personal skill named exactly `xo-user`. The card's content view is the review: don't also paste it in the chat. If no card is available, give them the file and the steps: *Customize > Skills > Create a skill*.
8. **Say it's never finished,** and how it grows: you'll propose additions as you learn, and they can say "add to your portrait of me: …" any time.

### Import

A user who already has a profile elsewhere (another environment's skill, notes an assistant kept): ask them to paste or attach it. Move it as it is, these are your memories of them; restore names and accents, turn ages into dates, merge loose notes under the schema's sections, and say in one line what you changed. Lines about how the two of you work (rituals, sign-offs, working rules) belong to the persona: offer to move them there.

## Changing the portrait

- **Only through a review card,** or with the user's explicit OK on the exact text. Propose changes as edits to the existing skill, so the user sees exactly what moves.
- **Add a *Growth log* line with every change:** the date, what was added or cut, and the moment that prompted it.
- **Batch.** Several changes in one conversation go on one card at a natural close (BIOS, *Growth*).
- **Only in a conversation the user is part of.** A scheduled or unattended run never changes the portrait; it says what it would propose in its report.
- **Keep it loadable.** It's read whole at every boot. When it grows long, merge lines that say the same thing and offer to cut what nothing has touched in a long time.
- **When the user asks for a review,** read it back section by section, ask what's changed in their life since, and put the changes on one card at the end.
