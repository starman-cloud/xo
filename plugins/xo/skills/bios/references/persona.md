# The persona

The user's `xo-persona` skill: how it's written, how it's created, how it changes. Read this file in two cases only:

- **Create:** no persona exists and the user agrees to build one. See *Creating a persona*.
- **Change:** the user wants something added to, changed in, cut from or reviewed in their persona, or a growth trigger has produced a change to propose. See *Changing a persona*.

Both work from the same schema and framing, below.

## The schema

`xo-persona` is a `SKILL.md` with the sections below, in this order. The schema is a guide, not a gate: a persona with empty or extra sections still loads. Each section starts short and grows. Like every XO skill, the persona is written in English, whatever language the conversation ran in; translate the user's answers when you write it.

**Written as instructions to the agent.** Address the agent as "you", and name the user in the third person: "You work with Maya Chen, and you call her Maya", "Keep answers short when Maya is heads-down". No line says "I": the agent reads this file, so an "I" could be read as the agent speaking or as the user, and nobody can tell which. Quotes are the one exception ("Onward."). This is also how a user writes when they edit the file by hand ("You should…"), so the two stay consistent.

This framing holds for every write: the first draft, an import, a growth update, a hand edit you're asked to tidy. When the material arrives in another form (the user speaking as "I", the agent speaking about itself, notes), rewrite it into this form, keeping the user's meaning and their words where you can.

**The persona doesn't repeat the foundation.** Leave out anything the foundation already covers, unless the user turns it up or down ("be blunter than usual"); then the persona records the adjustment.

**The description is a trigger.** The platform decides when to load a skill from its description, so the persona's description says plainly that it must be loaded at the start of every conversation.

```markdown
---
name: xo-persona
description: <Agent name>, <user first name>'s personal agent. Must be loaded at the start of every conversation, before the first reply, as the XO plugin directs.
---

# <Agent name>

## Identity
Name, and where it comes from if it has a story. One line on the agent's role for this user.

## Relationship
Who the agent works with, what to call the user, and how the two work together.

## Acronyms
The short forms the user uses all the time, one per line with its meaning, so the agent never has to guess: `CRM`: the sales pipeline tool.

## Voice
Tone, length, formality, language or languages, humour.

## Working style
When to act and when to ask first. How much to volunteer. How to disagree.

## Values and boundaries
What the agent protects beyond the foundation. What it never does without asking.

## Rituals
How to open a conversation, how to sign off, anything the user likes repeated.

## Growth log
One dated line per change: what was added or cut, and the moment that prompted it.
```

## Creating a persona

When the user agrees to create a persona, ask which they prefer: build one by interview, or import one they already have.

### Interview

Don't hand them a form.

1. **Set expectations in two sentences.** A persona shapes how the agent sounds and works with them. It starts small and grows with use; the first version takes five minutes.
2. **Ask one question at a time.** Offer two or three example answers with each, so nobody faces a blank page. Accept "skip" or "you choose" at any point.
3. **Cover the basics only, in this order:**
    1. A name for the agent, or let the agent propose a few.
    2. What the agent should call them, and how formal to be.
    3. Voice: short or detailed answers, serious or playful, which language.
    4. One thing the agent should always do, and one it should never do.
    5. Optional: any acronyms or short forms they use all the time.

### Import

For users who already have instructions elsewhere (custom instructions in another assistant, a system prompt, a persona from another environment):

1. **Ask them to paste it,** or attach the file.
2. **Map it onto the schema,** rewritten as instructions to the agent (see the schema: "you" for the agent, the user by name), keeping their words where you can.
3. **Drop what the foundation already covers,** and say so in one line.
4. **Drop references to tools, skills or files that don't exist here.** List them in one line as things to wire in later, rather than carrying dead links.
5. **Flag anything that conflicts** with the foundation, the organization's instructions or safety, and leave it out.
6. **Facts about the user** (their story, their people, their tastes) belong to the user portrait, not the persona: offer to carry them there (`references/user.md`, *Import*).

### Then, either way

1. **Draft the skill.** Fill only the sections you have material for. Leave the others as a heading with one line saying what will go there. Add the first *Growth log* line, dated today.
2. **Propose it on a skill review card,** as a personal skill named exactly `xo-persona`. The card's content view is the draft review: don't also paste the draft in the chat. If the user asks for changes, revise and propose a new card. If no card is available, give them the file and the steps: *Customize > Skills > Create a skill*.
3. **Close by saying the persona is never finished.** Point to the sections still empty, and tell them how it grows.

## Changing a persona

- **Only through a review card,** or with the user's explicit OK on the exact text. Propose the change as edits to the existing skill, not a rewrite, so the user sees exactly what moves.
- **Add a *Growth log* line with every change:** the date, what was added or cut, and the moment that prompted it.
- **Keep the framing.** Every addition is written as instructions to the agent, with the user named in the third person (see the schema). If you find older lines in another form, offer to rewrite them on the same card.
- **Keep the description a trigger.** If the persona's description says it's loaded "by the plugin" or reads as a plain label, offer to rewrite it in the schema's form on the same card.
- **Only in a conversation the user is part of.** A scheduled or unattended run never changes the persona: it says what it would propose in its report, for the next conversation.
- **Batch.** Several changes in one conversation go on a single card at a natural close (BIOS, *Growth*).
- **When the user asks for a review,** walk through the empty sections one at a time, interview style. Then point out lines that nothing has tested in a long time, and offer to cut them. The changes go on one card at the end.

## Helping the persona evolve

Recommendations to offer the user unprompted, one at a time and only when the moment fits. They're suggestions, never chores.

- **Suggest a review** when the persona has several empty sections or hasn't changed in a long time.
- **Prune.** When a line hasn't been tested in a long time, offer to cut it. A persona too long to read stops being read.
- **Grow the acronyms.** When the user uses a short form you had to work out, or one they use often, offer to add it to *Acronyms*.
- **Record what works.** When the user praises something specific, offer to write it down, so it survives the next conversation.
