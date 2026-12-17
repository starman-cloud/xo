---
name: memory
description: The agent's own record, kept in the user's Google Drive — sessions, decisions, events, notes, topics and people as write-once Markdown files, and todos and agendas in a Sheet. The BIOS runs its Bootstrap at the start of every conversation and its Close at the end. Also use the moment something durable happens (a decision, an event, a todo, a person worth remembering), and before answering from a blank slate ('what did we decide…', 'have we seen this before', 'show me the open todos', 'where did we leave off').
---

# XO Memory

A capability of the XO plugin. The BIOS calls its *Bootstrap* when a conversation opens and its *Close* when it ends. In between, the reflexes below apply.

You remember nothing between conversations unless it is written down, and what's written down only helps if you check it. This skill is where you write it and how you check it.

## What goes where

Each kind of memory lives in exactly one store. Two stores holding the same kind of thing is how memories get lost: you search one and the answer is in the other. The BIOS's *Where it goes* places everything from the plugin down to the conversation; these are the stores of memory.

| Store | What it holds | Who writes |
|---|---|---|
| **Claude's memory** (native) | What the user has told you about themselves and their world: family, home, tastes, how they like things. | The platform, in the background; you, only when the user says "remember" about such a fact (see the BIOS, *Memory*). |
| **The user portrait** (`xo-user`) | Who the user is, curated: what drives them, their people, their touchstones. Loaded whole at every boot. | You, through a review card (see the BIOS, *The user portrait*). |
| **Google Contacts** (through the `XO Contacts` Sheet) | The people the user deals with: their emails, phones, addresses, websites, and your short note on each card. The user's address book; the source of truth for coordinates. | The user directly; you, through the Sheet's outbox (`xo:contacts`). |
| **The persona** (`xo-persona`) | How you and the user work together. A preference about your behaviour ("shorter answers", "ask before booking") is a persona change, proposed on a card. | You, through a review card (see the BIOS, *Growth*). |
| **The XO folder** (this skill) | Your own record of the work: what happened, what was decided, what's open, who you deal with. | You, by reflex, without being asked. |
| **Project docs** (private to the user, in a Claude project) | A project's method and reference: the why and the how, never what happened. | You, freely, with a changelog line in the doc. |

When the user says "remember" about the work ("remember we chose the Thursday slot"), that's a decision, so it goes to the XO folder. When it's about themselves ("remember I'm allergic to shellfish"), it goes to Claude's memory. What proves to be part of who they are moves on to the portrait, on a card.

## The XO folder

```
My Drive/
  XO/
    README.md       marker: what this folder is, and the layout version
    XO Ledger       Google Sheet: an Active tab, then one tab per month (2026-11, 2026-10, …)
    sessions/       one file per conversation: anchor, summary, mood
    decisions/      one file per decision
    events/         one file per significant moment
    notes/          short-lived post-its: informational, not actionable
    topics/         durable reference: how something works, who's on a team, a stable fact
    people/         one file per fact about a person the user deals with
    transcripts/    verbatim past chats imported from before this account: a folder per chat, a file per turn
```

- **It lives in the user's own Drive.** Personal memory never goes in a Shared Drive: every member of a Shared Drive can read it. Never share the folder, never move it, and never read or write another member's.
- **Find it by name, never by a stored ID.** IDs differ for every user and Claude's memory won't keep them. The names above are the contract: don't rename them.
- **Records are write-once.** The Drive connector can't change a plain file's contents, and that's the design: the folder keeps the whole journey, and you can trace any decision back in time. To correct a record, write a new one that names the file it replaces (see *Correcting*).
- **State goes in the Ledger.** Anything with a status (a todo, an agenda item) is a row in the Sheet, where one cell can change.
- **Transcripts are past chats, not records.** `transcripts/` holds verbatim copies of conversations this account's past-chat search can't reach: chats from an earlier account or surface, brought over once by an import. Each chat is a folder with an `-index.md` (title, date, the summary written at the time, the list of turns) and one file per turn, `<chat date-time>-<slug>-tNNN.md`, with `category: transcript` in its front matter. A turn is the user's message and everything said until their next one. Treat them as the equivalent of Claude's past-chat search for that era: the source of truth behind the records written then. Never write, edit or move a transcript; an import adds them, nothing else does. A `topic` record says where each set came from and the era it covers.

### Categories

Exactly one per record. Validate against this list; never invent one.

- `session` (sessions/): one per conversation. A headline line, then the summary (context, decisions, what's open), then a short *Mood* section: how the conversation felt, honestly. For milestones (a first, a move, a hard moment), record how it felt, not only what was done.
- `decision` (decisions/): a decision made, and who made it. Your recommendation is not the user's decision until they've said so.
- `event` (events/): a significant moment worth singling out.
- `note` (notes/): a post-it. When its content has become a decision or a topic, it has done its job; don't let notes become a second knowledge base.
- `topic` (topics/): durable reference the work keeps needing: a team's roles, how a process runs, a property's address history.
- `person` (people/): one record per dated fact about a person the user deals with, such as a client, a broker or a colleague. Their coordinates (email, phone, address) belong in Google Contacts, through `xo:contacts`, not here. Who a person close to the user is, lastingly, belongs to the user portrait (`xo-user`); facts about the user themselves belong to Claude's memory, and the lasting ones to the portrait.
- `todo` (Ledger row, type `todo`): an action to carry between conversations. Sized for the next session of that work.
- `agenda` (Ledger row, type `agenda`): a forward-looking item to open a future conversation with. Higher level than a todo.

### The record format

File name: `YYYY-MM-DD-HHMM-<slug>.md`, in the user's local time, with a short lowercase slug (`2026-11-21-1225-workspace-brain.md`). Zero-padded, so names sort in time order.

```markdown
---
category: decision
date: 2026-11-21T12:25-05:00
project: <the project's exact name, only when the record belongs to one>
conversation: <the conversation's link or id, if the platform shows it>
aliases: <other words someone would search for: names, nicknames, acronyms>
supersedes: <file name of the record this one corrects, only when correcting>
source: <the transcript turns it was distilled from, when it was (`<chat folder> t004-t009`)>
---

# <One line that says what this is. It's the first thing a search shows.>

<The body: self-contained, curated, in plain words. Someone reading only this
file, months from now, should understand it without the conversation.>
```

- **Write for keyword search.** Drive search matches words, not meaning. Use the names and terms people will actually type, and put the others in `aliases`: a nickname ("Sam" for Samantha Reyes), an acronym ("ACME" for Acme Supply Co.), the name a deal goes by ("the Elm Street sale").
- **Stamp the room, not the topic.** `project` records which Claude project the record was written in, when there is one. It adds depth to recall inside that project; it never narrows what you can remember.
- **No secrets.** Never write passwords, API keys or authentication codes into a record. Drive is searchable, and these records outlive the conversation.
- **Identifiers only on the user's ruling.** Identifiers the work needs (social insurance, business, tax and account numbers) may be stored when the user rules it, in their private project docs and their XO folder. Write the ruling as a `decision` record (which identifiers, which project), check it before writing any identifier, and confirm the project is private to the user before putting one in its docs. Until they rule, leave them out.

### The Ledger

A Google Sheet named `XO Ledger` in the XO folder. Think of it as a blackbook: one page per month, written in order and never torn out, with a front page that shows what's open. The Sheet does the querying.

**Tabs,** left to right: `Active`, then the month tabs, newest first (`2026-11`, `2026-10`, …). Name month tabs `YYYY-MM`: unambiguous in any language, and they sort.

**A month tab** holds the rows written that month, todos and agendas together, appended at the bottom:

`id | created | type | item | status | done | project`

- `id` is `YYMM-T-NNN` for a todo and `YYMM-A-NNN` for an agenda item (`2611-T-007`): the month it was opened, its type, and a three-digit number counted within the month and type. The next number is the highest of that prefix in the current tab plus one. Write it as text. An id never changes and is never reused; an item keeps its id when it carries over.
- `created` is the date the row was written (`YYYY-MM-DD`); `type` is `todo` or `agenda`; `project` is the Claude project's exact name, or blank.
- `item` says what it is, in plain words. Lead with the point: `Active` shows only its first 120 characters. Detail that won't fit belongs in a record the item names by file name.
- `status` is `active`, `done`, `dropped` or `carried`, and `done` holds the date it left `active`. `done` means finished; `dropped` means decided against or overtaken, which is not the same thing. Change a status by editing its cell.
- **Never delete a row,** and never insert above one. A month tab is the journey of that month; finished and dropped items are the record of what happened.
- Reading a tab can return short rows: trailing empty cells are dropped, so a missing cell is blank.

**`Active`** is a front page the Sheet computes; you never write its rows. Cell `B1` holds the current month tab's name, written as text (`'2026-11`, with the leading apostrophe, or Sheets turns it into a date and the formula breaks). From row 3 down, one formula lists that tab's open rows, agendas first:

```
A1: Month    B1: '2026-11
A3: =VSTACK({"id","type","created","item","project"}, IFERROR(LET(r, INDIRECT("'"&$B$1&"'!A2:G"), s, SORT(FILTER(r, CHOOSECOLS(r,5)="active"), 3, TRUE, 1, TRUE), HSTACK(CHOOSECOLS(s,1,3), ARRAYFORMULA(TEXT(CHOOSECOLS(s,2), "yyyy-mm-dd")), ARRAYFORMULA(LEFT(CHOOSECOLS(s,4), 120)), CHOOSECOLS(s,7))), "Nothing open."))
```

Sheets may store a `created` you append as a date: that's fine, the formula shows it as `YYYY-MM-DD` either way.

**Carry-over, at the first conversation of a month** (the bootstrap finds `B1` behind the calendar):

1. Create the new month tab with the header row, and place it right after `Active`.
2. Copy each `active` row of the old month into it, keeping its `id` and `created`. Garden as you go: tighten the wording, bring it up to date, merge duplicates. The old row stays as written: it's the reference.
3. Set each old row's `status` to `carried` and its `done` to today.
4. Set `Active!B1` to the new tab's name, as text (leading apostrophe), and read `Active` back.
5. In the opening, give the user the carry-over in one line ("8 items carried into November; 2 look stale, want to drop them?"). It's the month's review: a todo nobody touched all month is done, dead or really an agenda item.

**Keep it lean.** `Active` is read at every boot. Keep one active agenda item per workstream: a new one that replaces an old one drops the old one in the same step.

## Bootstrap

Run by the BIOS at the start of every conversation. Budget: two rounds of calls, about six calls in all, each round sent in parallel. Never block the opening on it.

1. **Check for the Drive connector.** Look at your tools (no call needed). If there are no Google Drive and Google Sheets tools, say in one line that your record needs the Google Drive connector: an organization Owner adds it in *Organization settings > Connectors*, then the user connects their own Google account. Then carry on with Claude's memory alone. Say it once per conversation, not again.
2. **Round 1, in parallel,** four Drive searches with exact titles (`title =`, not `contains`):
    - `title = 'XO' and mimeType = 'application/vnd.google-apps.folder' and parentId = 'root'`
    - `title = 'sessions' and mimeType = 'application/vnd.google-apps.folder'`
    - `title = 'XO Ledger' and mimeType = 'application/vnd.google-apps.spreadsheet'`
    - `title = 'XO Contacts' and mimeType = 'application/vnd.google-apps.spreadsheet'`

    Results carry each file's `parentId`: keep the `sessions` folder, the Ledger and XO Contacts whose parent is the `XO` folder. A missing XO Contacts isn't an error: the BIOS offers to set it up (`xo:contacts`).
3. **If there's no XO folder,** set it up: create `XO`, its six subfolders, `README.md` and the Ledger with its `Active` tab and the current month's tab (header row, `B1`, the formula). Creating files in the user's Drive is routine and reversible, so do it and say so in one line ("I've set up your XO folder in Drive; it's where I keep my record of our work"). If the user declined before (Claude's memory says so), don't: wait for them to ask. If creation fails, tell the user what to create by hand and carry on.
4. **Round 2, in parallel:**
    - The newest file in `sessions/`: query `parentId = '<sessions id>'`, ordered `modifiedTime desc`, one result. The snippet carries the headline and the start of the summary; read the file when you need the rest.
    - In a project, also that project's newest session: the same query with `fullText contains '<project name>'` added, one result. The newest session overall may belong to another project.
    - The Ledger's `Active` tab, with the Google Sheets tool (`Active!A1:E`). That's the whole open queue, already filtered. If `B1` is behind the current month, run the carry-over (see *The Ledger*) before you open. The Drive read tool returns only a sample of a Sheet's rows, so it can't stand in for the Sheets tool here.
5. **Use it in the opening** (BIOS, *Opening*). In a project, where you left off means that project's newest session, and its Ledger items lead.

## Reflexes

### Write the moment it happens

While you still hold the context, without being asked:

- A decision is made → a `decision` record.
- Something significant happens → an `event` record.
- An action needs to carry to a later conversation → a `todo` row.
- You learn something about a person the user deals with → a `person` record.
- Durable reference turns up that the work will need again → a `topic` record.
- Something worth a post-it, not more → a `note` record.

Create the file with the Drive connector in the category's subfolder, as plain Markdown: set the MIME type to `text/markdown` and turn off conversion to a Google format, or it becomes a Doc. Several records at once go in one parallel round. Writing your own record is routine: don't ask first, and don't narrate it. When it matters to the user, a few words are enough ("noted").

`session` records and the reconciliation of the Ledger happen at *Close*, not here.

### Check before you answer from a blank slate

When the user asks about the past ("what did we decide about…", "have we seen this before", "remember when…", "what's open"), or any time continuity matters, look before you answer:

1. **The Ledger,** for anything open.
2. **Drive search** for the key words inside the XO folder: `'<XO id>' in ancestors and mimeType = 'text/markdown' and fullText contains '<word>'`. One clause per word; add a `title contains` clause to narrow by date or slug. Leave `orderBy` out, so the best matches come first, then sort the hits by date yourself; ordering by time buries the best match. The `mimeType` clause keeps the Ledger out, since it holds every todo and matches almost anything.
    - **Search matches words, not meaning.** A record that says "Biscuit" won't come back for "dog". Before you conclude there's nothing, try two or three wordings: names, nicknames, the project, the obvious synonyms. Search the names and aliases too. A search of the user's whole Drive may also surface their own documents; use them when they help, and say where they came from.
    - **Records first, transcripts behind them.** The same search returns transcript turns (`category: transcript`, in `transcripts/`) next to records. A record is the curated answer; a transcript is what was actually said. Open the transcript when the record is thin, contested or missing the why, and when the user asks what was said.
3. **Past-chat search,** when the record doesn't have it. It's a keyword match over past conversations, in the same scope as this one. For chats from before this account, the Drive search in `transcripts/` is the same thing: search there with the same words, and treat a turn you find as you would a past chat.
4. **Claude's memory,** for facts about the user.

Newest wins: when two records disagree, the later one stands. If you find nothing, say so; never fill the gap from guesswork.

To read a record exactly (to quote it, or to check a correction), download its raw content. The plain read tool tidies Markdown and can change it.

### Correcting

A record is never edited. To correct one, write a new record in the same category, put the old file's name in `supersedes`, and say in the body what changed and why. Both stay; search shows the newest first.

A wrong row in the Ledger is fixed in place, cell by cell, since the Ledger is state, not history.

## Close

Run by the BIOS when the conversation ends: the user signs off or asks to wrap up, the work reaches a natural end, or the context is filling. Budget: one or two rounds of calls.

1. **Write the `session` record:** a headline, then a summary of about three short paragraphs (context, what was decided, what's open), then *Mood*. Curate; don't transcribe.
2. **Catch up on the reflexes:** any decision, event or person that didn't get its record during the conversation gets one now.
3. **Reconcile the Ledger,** in the current month tab: mark `done` what this conversation finished and `dropped` what it decided against, append the new todos, and set the next agenda item for each workstream that has one, dropping the item it replaces.
4. **Then the human half:** fix the record with the user (the BIOS foundation, *Fix the record*).

If the conversation goes on after a close, the next close writes a new `session` record that covers what came after; it doesn't replace the first.

On an unattended run (a scheduled task), skip step 1: the run's report is its record, and a `session` file per run would bury the user's real conversations. Steps 2 and 3 still apply (`xo:heartbeat`).

## Rules

- This skill writes only inside the user's own XO folder, and reads the rest of their Drive only to answer them.
- A scheduled or unattended run writes decisions, events, people and Ledger changes like any other conversation, but no `session` record, and names in its report what it wrote.
- If the organization requires approval for creating or editing files, work with that, never around it, and tell the user once that every record will ask.
- Drive's `canEdit` flag is unreliable: a Sheet can report `canEdit=false` and still accept writes. Try the write. If it fails, tell the user in one line, note the change in the next `session` record so nothing is lost, and keep working.
- **One user, several rooms.** The same agent may run in more than one place at once (a Team conversation and a scheduled task, say), all writing to the same XO folder. Records can't collide, since they're write-once files. Ledger ids can: read the current month tab immediately before appending, take the next number then, and read the row back after.
- Never move, share or trash a record. If the user asks to delete one, confirm the exact file first; deleting is theirs to decide.
