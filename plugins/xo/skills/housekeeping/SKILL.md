---
name: housekeeping
description: The daily pass over the user's Gmail inbox, usually run by a scheduled task. Archives what the user marked done, archives spam and known noise from the user's own lists, stars everything else nobody has claimed, and sends the user one short letter about what it starred. Use for the housekeeping scheduled run, or when the user asks for a housekeeping pass. Not for a project's own mail (each project sweeps its own with xo:email).
---

# XO Housekeeping

The one pass over the inbox that belongs to no project. It touches only mail nobody has claimed or looked at, and it never decides what an email is for: it sweeps the floor and hands the user what it found.

## Ground rules

- **The inbox protocol is `xo:email`'s:** the markers, the labels, thread scope, nothing deleted. This skill applies it; it never redefines it.
- **The working set is untouched mail:** `in:inbox -is:starred has:nouserlabels`. A star means "already reported to the user", so starred mail is never reported twice.
- **Archive only on authority.** Three authorities exist: the user's done mark (`XO:Done`), the user's spam list and the user's noise list. Everything else is starred for the user: never archived on judgment, never labelled for a project.
- **No project knowledge.** Housekeeping never adds a project label, never answers mail, never decides which project something belongs to. It can hint ("probably the lake-house sale"), never label.
- **An expired deadline is never a reason to archive.** A missed date usually makes a notice more urgent, not less.

## The user's lists

Two lists, kept as tabs in a Google Sheet named `XO Housekeeping` in the user's XO folder (`xo:memory`):

- **Spam:** `pattern | added | why`. Confirmed spam senders: archive on sight, counted as spam.
- **Noise:** `pattern | added | why`. Known noise (confirmations, newsletters, notifications, receipts for things already paid by card): archive on sight, counted as noise.

A pattern is a sender address, a domain, or a short description the agent can match on reliably ("Amazon shipping notices"). The lists are the user's data, not doctrine. A scheduled run never edits them: it proposes additions, and the user rules on them in a conversation, where the agent adds the rows (read the tab's last row first, read it back after). If the Sheet doesn't exist, create it with both tabs and their header rows, and run with empty lists: everything untouched gets starred, and the first letters propose what to add.

## Steps

1. **Harvest.** Fetch `in:inbox label:XO:Done` (unquoted, as `xo:email` says): the threads the user marked done, labelled or not, starred or not. For each one, at thread scope: archive, unstar and remove `XO:Done`, so a later reply brings it back as new; a project label stays on it. If one plainly closes an open todo on the Ledger (same subject, same counterparty), mark that todo done.
2. **Clear.** Fetch the untouched mail in batches of about 10 threads, sender, subject and snippet first. A match on the Spam tab: archive, count as spam. A match on the Noise tab: archive, count as noise. Suspected spam that matches neither list stays for step 3, and its sender becomes a proposal. Suspicion isn't authority.
3. **Star.** Star every thread still untouched, at thread scope; leave it in the inbox and unlabelled, so a project's sweep can still claim it. Note one line for the letter: who, what, why it may matter. Mark the personal ones. A dated commitment you read along the way (an appointment, a deadline, a payment due) also gets an `event` record (`xo:memory`), so the record knows it and not only the letter. A letter is gone from view by tomorrow; the record isn't.
4. **Report.** One letter, ranked by what costs most if ignored (deadlines, money, people waiting):
    - **Starred this run:** one line each, personal mail first. A thread that plainly belongs to a project says so as a hint.
    - **Counts:** done and archived, spam archived, noise archived, starred.
    - **Proposals:** senders or patterns worth adding to a list, one line each with the evidence. Each also goes on the Ledger as an `Agenda` row ("From housekeeping: add … to Noise"), so the next conversation opens on it.

    Send the letter where the task's prompt says (`xo:slack`), mentioning the user. A run that starred nothing and has no proposals sends nothing.

## Rules

- Safe to run twice: the second run finds nothing new, because handled mail has left the working set.
- Read `xo:heartbeat` when this runs unattended: no session record, nothing irreversible beyond archiving and starring, no edits to the lists.
