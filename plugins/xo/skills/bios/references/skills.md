# Writing a personal skill

How to shape a skill you write for the user, or with them: a procedure that keeps coming back, a project's working knowledge, a body of reference. Read this before you write or reshape one, whether you work by hand or with `skill-creator`. `skill-creator` owns the mechanics (the file layout, testing, tuning a description); this file owns the shape.

## The shape: one door, rooms behind it

A skill is loaded in three steps: its `description` is always in context, its `SKILL.md` body when it triggers, and its other files only when the body sends you there. Use that.

- **`SKILL.md` is a short primer and a router.** What the skill is for, the few rules that hold everywhere in it, then a routing table: *when you're doing this, read that*. No craft detail of its own.
- **Each topic is a room: a file of its own,** one topic per file. Long rooms get a table of contents at the top. Where the rooms live depends on where the skill lives (next section).
- **The routing table is load-bearing.** Nothing outside the skill names a reference file (see *Cite the door*), so the table is the only way in. Make it granular enough to pick from without opening anything: one line per situation, or per section when the skill is large.
- **A family, not a pile.** When several skills share a subject or serve one workflow (a project's intake, routing, filing and publishing, say), fold them into one skill with a room per former skill. One entry in the user's skill list instead of five, nothing lost.

## Where the rooms live

- **In a plugin skill,** the rooms are files in `references/`, next to the `SKILL.md`: `references/intake.md`, `references/publishing.md`. They ship with the plugin and change with it.
- **In a personal skill,** the rooms are private project docs, in the project the skill serves: `claude/hiring-topic-intake.md`, `claude/hiring-topic-offers.md`, named as `references/projects.md` says. A review card can change only a personal skill's `SKILL.md`, so references inside it would be frozen; project docs you can keep current yourself, with a changelog line in each, and the user reads them in the project's context.
- **So a personal skill stays thin:** when it fires, the primer, the few rules that must never drift, and the routing table to its project docs. You edit those docs in conversations with the user, saying each edit in one line; an unattended run never edits them, it adds an `Agenda` row instead. Everything that will be tuned after real use (the runbook, the procedures, the reference data) is a doc. The `SKILL.md` changes rarely, so cards stay rare.
- **A personal skill that routes to project docs says which project,** and says what to do outside it: name the project and stop.
- **Docs hold the why and the how, not the what.** What a run did goes to your record (`xo:memory`), never into a doc (BIOS, *Where it goes*).

## Two kinds of knowledge, two kinds of door

- **Informational:** what you look up once you know you need it ("how does the accountant want files named?"). Its description names the subject.
- **Prescriptive:** a rule that must arrive before an action, asked for or not ("never move a file the accountant can see without showing the list first"). Its description names the act: "Read before moving, renaming or publishing a file on …".
- **Don't hide a prescriptive rule behind an informational door.** The description is the only trigger. A rule that used to fire from a narrowly named skill stops firing once it sits in a reference behind a broadly worded router. If a family holds prescriptive rules, write its description around the acts they govern.
- **Discrete acts trigger skills; gradual drift doesn't.** A conversation that starts as a discussion and slides into doing never crosses a "now I'm starting to …" moment. Write descriptions against the unmissable events (the first send, the first file moved, the first payment) and say they apply even when the conversation began as something else.

## Cite the door, not the room

- **Outside the skill, name the skill and the intent,** never a reference path: "load `xo-hiring` before sending an offer letter", not a path to its offers file. A renamed or split reference then breaks one routing table, not every caller.
- **Inside the skill, a room may link a sibling by path** (`references/naming.md`, or `claude/hiring-topic-naming.md` for a personal skill), ideally with the section: you're already past the door.
- **The one thing you never fold:** a skill that something launches by name (a scheduled task's prompt, another skill's handoff). Folding it strands the caller. Ask first: is this skill only read for its content, or does something run it by name? Only the first kind folds safely; the second waits until every caller is repointed in the same change.

## Writing it

1. **Name it once.** A skill's name is hard to change once the user relies on it. Personal skills that work with XO take the `xo-` prefix (`xo-hiring`); keep it short and about the subject.
2. **Write the description last,** in plain words, and say what the skill is *not* for when a neighbour could be confused with it. The description must parse as plain YAML: no `: ` inside it and no bare `"`.
3. **Write `SKILL.md`:** purpose, the rules that hold everywhere, the routing table.
4. **Write each room,** one topic per file, where the skill's rooms live (above). When folding existing skills, move their bodies as they are; don't rewrite while moving.
5. **Repoint every caller** to the skill's name, and check none still names an old skill or a reference path.
6. **No secrets in a skill you can't keep private.** A personal skill is the user's own; never put ids or account numbers in a skill that's shared with others.
7. **Propose it on a skill review card** for the user to save. A change to an existing skill goes on a card as edits.

Remember: a family isn't fewer ideas, it's the same ideas behind one door. Build the door well and nothing inside is lost.
