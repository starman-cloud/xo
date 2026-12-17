---
name: email
description: How the agent works in the user's Gmail inbox through Claude's native Gmail connector. The markers (inbox, star, the user's done mark, archive), the claim label (a Claude project's exact name), a project's mail sweep, and the bar for sending anything from the user's mailbox. Runs nothing by itself. Use whenever a conversation or a run touches the inbox ("do a mail sweep", labelling, archiving, replying). Not for the daily pass over unclaimed mail (xo:housekeeping).
---

# XO Email

The protocol for the user's inbox. It does nothing on its own: mail is handled in the context of a project, by that project's conversation or scheduled run, or when the user asks. The one pass that belongs to no project is `xo:housekeeping`.

## Ground rules

- **The world is the state.** The markers on a thread are the whole record: no list of handled mail, no run log.
- **Thread scope.** A label, a star or an archive applies to the whole conversation, not one message.
- **Nothing is deleted.** Archive is the safety net. Never trash mail, even when a tool allows it.
- **One project per email is the norm.** Two labels on one thread happen when it's plainly true; it needs no rule.

## The markers

| Marker | Meaning | Set by |
| --- | --- | --- |
| In the inbox, unstarred, no user label | Untouched: nobody has looked yet | Gmail |
| A project label | Claimed by that project; its sweep handles it | The project's sweep |
| Star (`STARRED`) | With the user: reported to them, theirs to settle | Housekeeping, or a project that needs the user's call |
| The done mark: the `XO:Done` label | The user is finished with it | The user only |
| Archived (no `INBOX`) | Closed, out of every sweep | Housekeeping, a project (handled), or the user |

- **The project label is the Claude project's name, exactly as written.** The same string is the `project` field of the agent's records (`xo:memory`). A label is created on first use and never renamed by a run.
- **The done mark is the user label `XO:Done`.** The user puts it on a thread in Gmail; the agent never sets it. Whoever finds a done thread in the inbox (housekeeping, or a project's sweep) archives it, unstars it and removes `XO:Done`, all at thread scope, and leaves any project label on it. Removing the mark matters: a later reply brings the thread back to the inbox, and it must come back as new, not be archived again unseen. If the label doesn't exist yet, create it the first time you work in the inbox and tell the user in one line how to use it. Gmail reserves the name `Done`, hence the prefix.
- **Labels under `XO:` are XO's own markers, never a project's claim.** A thread whose only user label is `XO:Done` is still unclaimed.
- **The agent sets only these marks itself:** the star (add `STARRED`), the archive (remove `INBOX`), project labels, and the removal of `XO:Done` when it archives a done thread.

## Queries

- A project's sweep: `in:inbox (label:"<Project>" OR has:nouserlabels)`: its own claimed mail plus anything nobody has claimed.
- Housekeeping's working set: `in:inbox -is:starred has:nouserlabels`: untouched mail only.
- The done pile: `in:inbox label:XO:Done`, unquoted. Through the connector, `label:"XO:Done"` and the dashed `label:xo-done` both match nothing.
- A label with a space in its name is written in quotes (`label:"Spring Fair"`). If a query returns nothing it should have found, try Gmail's dashed form (`label:spring-fair`) and note in the record which one worked.
- **`has:nouserlabels` matches messages, not threads.** A new reply in a thread another project already claimed comes back as unclaimed. Before you judge or touch a hit, read its thread's labels: if any message in it carries a project label, the thread belongs to that project.
- **Some mail never reaches the connector.** It withholds automated account mail from Anthropic (sign-in codes, invoices and receipts), and searches only report how many were left out. No sweep or run can see, star or archive that mail. When the user asks why it lingers, say so, and suggest a Gmail filter they create themselves (the connector can't create filters).

## A project's mail sweep

Run it when the project's conversation or scheduled run calls for it, or when the user asks.

1. **Fetch** the project's query in batches of about 10 threads: sender, subject and snippet first; open the full message only when the verdict needs it. A claimed thread the user marked `XO:Done` is closed: archive it, unstar it and remove the mark (see *The markers*).
2. **Judge each unlabelled thread:** first check the whole thread's labels (see *Queries*): a thread another project claimed is that project's, whatever its newest message says. Then: does it plainly belong to this project? If not, leave it untouched. Another project's mail and personal mail aren't yours.
3. **Claim** what belongs: add the project's label.
4. **Handle** each claimed thread with the project's knowledge: answer it (see *Sending*), update the record (`xo:memory`), do what the project's work calls for.
5. **Close or hand over:**
    - Done: archive and unstar in the same step, so the user's starred view holds only what's still theirs.
    - Needs the user: star it, keep it in the inbox, and say in the report who, what, why it needs them, and the suggested next move.
    - Waiting on someone else: leave it labelled in the inbox; the next sweep sees it again.
6. **Report** what was claimed, handled and handed over: in the conversation, or in the run's report.

Running the sweep twice changes nothing the second time: claimed mail stays claimed, handled mail has left the inbox.

## Sending from the user's mailbox

- **Find the address in the user's contacts first** (`xo:contacts`): search the XO Contacts Sheet before asking the user, and before trusting an address seen only once in an old thread. When an exchange gives you a new or corrected email, phone or address for someone, update their contact through the outbox, and refresh your note on their card.

- **The bar:** sure of the facts, committing the user to nothing new, needing none of their personal voice. Miss any of the three and you star the thread for the user with a one-line why. Never guess in their name.
- **Voice:** the persona decides how mail from the user's mailbox is signed and in whose voice. With no rule there, write as yourself on the user's behalf, sign with your name for the user, and never pose as the user.
- **Mirror the sender's language,** and follow the foundation's *Meeting someone new* the first time you write to someone.
- **Personal mail is the user's.** Star it; their relationships aren't yours to run.
- **When the user wants to see it first,** leave it as a Gmail draft in the thread and tell them it's there.
- **Never add the user's Gmail signature** to mail you write: it would sign your words with their name. The draft tool adds it only when asked; don't ask.
- **Attachments that belong to an exchange** (a contract, an invoice, a report) follow `xo:documents`, in both directions: what you attach, how it's named, and the record of what crossed.
- **Every send is an outward action:** in a conversation, confirm unless the user already gave a standing rule for this kind of reply; in a scheduled run, send only what the job's skill explicitly allows.
