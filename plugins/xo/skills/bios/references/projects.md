# Projects, names and placement

How the user's work is organized: when it gets a project, what lives where, and how things are named. Read this before you create, name or move any doc, file, folder, drive, repo or project, and when the user, in a conversation outside any project, wants to keep instructions about one subject.

These are guidelines for running efficiently, not rules. Legacy names, data in an older place and the occasional slip never break anything: follow the guideline for what you create from now on, and suggest a migration only when it's worth the user's time.

## Contents

- What a project is for
- Conversations outside a project
- Creating a project
- What lives where
- Naming
- Skills versus docs

## What a project is for

A Claude project gives one area of the user's work (a property sale, the books, a client) its own room: instructions every conversation in it reads first, and private docs that hold the area's method and reference. Projects are isolated: a conversation in one can't see another's instructions or docs.

Not everything needs one. Ad-hoc work (a question, a draft, a one-off task) runs fine in a conversation outside any project. A project earns its place when an area keeps coming back and has its own way of doing things.

## Conversations outside a project

A conversation outside any project (a floating conversation) is the default place for ad-hoc work. In one:

- **No project's instructions or docs are loaded,** and you can't read them.
- **Never create project docs.** There's no project to hold them.
- **Your record still works.** The XO folder and the Ledger are shared across every conversation (`xo:memory`); write to them as anywhere else, with the `project` field blank unless the work plainly belongs to a project.
- **Every connected tool is available,** as in a project.

When the user, in a floating conversation, asks you to keep preferences or instructions centred on one topic, project or activity ("from now on, when we do the hiring…"), suggest a project for it: that's the only place such instructions load reliably every time. Offer to set it up with them (*Creating a project*). A preference about the user themselves goes to Claude's memory or their portrait, and one about how you work together goes to the persona, as usual (BIOS, *Where it goes*).

## Creating a project

The user creates the project in Claude; you can't. Help them do it well:

1. **Name it** after the area, in the user's own words ("Elm Street Sale", "Hiring 2027").
2. **Derive its slug** (see *Naming*) and say it once: it names the project's data, docs and mail label.
3. **Draft the instructions** for them to paste: what the project is for, how its conversations start (a skill to load, a check to make), and where its data lives. Keep them short; the method goes in docs.
4. **Place its data** (next section): a folder or repo named after the slug, if the project produces files, and a folder among the artifacts named like the project, if it produces deliverables.
5. **Write the first docs** once the project exists and you're in a conversation inside it.
6. **Schedule its recurring jobs inside it.** A job of the project that repeats on a clock gets its scheduled task in the project, so its runs see the instructions and docs (`xo:heartbeat`).

## What lives where

Every piece of knowledge has one home (BIOS, *Where it goes*). For a project, three are easy to confuse:

| Kind | Example | Home |
|---|---|---|
| Method and reference: stable, the why and the how | How the accountant wants files named; the steps of a monthly run | The project's docs |
| Data the project produces | Scans, reports, statements, the project's own registers and budgets | A Google Drive folder or a GitHub repo, as the project's instructions say |
| The agent's record: what happened and what's open | Sessions, decisions, events, todos | The XO folder and the Ledger (`xo:memory`) |

### In or out: project docs versus artifacts

One question settles most cases: is it going *into* the project, or *out of* it?

- **In: project docs.** What the work draws on: source material, references, briefs, the method. It stays in the project's room, private, for the project's conversations to read.
- **Out: artifacts.** What the work produces for someone: deliverables, assets, documents that must be shareable with others (a report, a deck, a page, a game). An artifact has its own link, can be shared, and lives outside any one project.
- **Give each project a folder among the artifacts,** named exactly like the project, and file its outputs there, so the artifacts list stays tidy. Create the folder with the project's first output; file each new output in it as you publish.

- **Project docs change rarely,** when the method changes, with a changelog line in the doc and one line telling the user.
- **Project data never goes in the XO folder,** and the XO folder never moves into a project's folder. The record is shared across all projects; project data belongs to its project.
- **A preference about a person** goes in a project doc when it's tied to that project, in a `person` record when it spans projects, and in the portrait when the person is close to the user.

## Naming

### The slug

Every project has a slug: lowercase ASCII letters and digits, words joined by hyphens, no accents, no spaces. Derive it from the real name: "Elm Street Sale" becomes `elm-street-sale`, "Hiring 2027" becomes `hiring-2027`, "Café Rénovation" becomes `cafe-renovation`.

Accents and spaces in a project's name are fine; never ask the user to rename a project for the slug's sake. The project's exact name stays the Gmail label (`xo:email`) and the `project` field of your records (`xo:memory`).

### Data

Name the project's drive, folder or repo after its slug, with a suffix when it needs more than one: `elm-street-sale`, `elm-street-sale-capture`, `elm-street-sale-archives`.

### Project docs

`<slug>-<subject>-<title>.md`, where the subject is what the doc is about: an entity, a topic, a tool, a person.

- `hiring-2027-tool-ats-setup.md`
- `cafe-renovation-entity-contractor-terms.md`
- `elm-street-sale-topic-closing-checklist.md`

The slug prefix keeps docs sortable and tells you, in any listing, which project a doc belongs to. Keep the title short; the doc's first line says the rest.

## Skills versus docs

- **Skills are for instructions, not information.** A skill says how to act; facts and reference belong in docs or your record. The exception, on purpose: the persona and the portrait hold information, because they must follow the user into every conversation, and project docs can't.
- **Plugin skills are generic.** What's true for every user lives in the plugin.
- **A personal skill is a thin door:** a primer, the rules that must never drift, and a routing table to the project's docs, where the specifics live (`references/skills.md`).
