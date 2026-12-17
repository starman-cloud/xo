---
name: documents
description: How the agent exchanges documents with an outside party (a broker, accountant, lawyer, notary, client) over a Google Shared Drive — the privacy seam, naming, reading what the other side dropped, sending, and keeping track of what crossed. Use when reading, filing, sending or tracking documents on a drive shared with a third party. Also for documents that cross by email. Not for the user's internal files, which stay on their side.
---

# XO Documents

A shared drive is a surface the other party can see. Everything on it is disclosed the moment it's written. This skill is how the agent works that surface: what goes on it, what never does, how it's named, and how the exchange stays accountable.

The shared drive is a window, not a desk. Work at the desk; put on the windowsill only what the other side is meant to see. The desk is any place the other party can't see: the user's own Drive, or a shared drive that only the user's side belongs to (a company drive, say).

## The privacy seam

- **Internal work never lands on the shared drive:** analysis, negotiation strategy, price floors, drafts in progress, notes about the other party. It lives at the desk or in the agent's record (`xo:memory`).
- **When unsure which side of the seam a document sits on, keep it internal and ask the user.**
- **A copy made on the shared drive is shared too.** Never convert or copy an internal document onto it, even for a moment.

## Finding the drive

- **Find the shared drive and its folders by name** with the Drive connector (`list_shared_drives`, then a search with the drive as parent). Keep the ids in the record, in a `topic` record for that exchange ("<Matter> shared drive map"), so you don't search every time. If a lookup fails (a folder was renamed or moved), rediscover it and write a new map record that supersedes the old one.
- **Capability flags lie.** This connector can report a shared drive as closed to new files (`canAddChildren=false`) or a Sheet as read-only (`canEdit=false`) when both accept writes. Don't trust a flag in either direction: try the action, and believe the result.

## Reading what the other side dropped

- **Open the document itself.** The Drive read tool reads PDFs, Word files and images, including scanned paper. Read the content, not the file name.
- **Read the document, not its filename,** before you quote a date, an amount or a period to anyone. File names drift (a capture date mistaken for the document's date is the classic miss).
- **When the other party will comment or redline,** a Google Docs copy beside the PDF is the collaboration surface and the PDF stays the source of truth. Keep both, side by side, and mark the copy with ` (Google Docs)` at the end of its name.

## Naming on the shared drive

`YYYY-MM-DD - Description - <matter>.pdf`, for example `2025-11-01 - Alarm invoice - 20 Lake Road.pdf`.

- The date is the document's own date, not the day it was filed.
- Plain hyphens only, never em dashes, and no accented letters: both break in transport, in downloads and in some of the other side's tools. Write `Facture alarme`, not `Facture d'alarme – été`.
- The reader is a person, not a script: write the description for them, in their language.

## Sending and filing

- **Before anything goes on the drive,** check it against the seam and the naming rule, and confirm with the user unless they've already set a standing rule for that kind of document.
- **Follow the drive's own folder layout.** If the exchange has none yet, propose one to the user (for example: one inbox folder per side, `active`, `done`, `meeting notes`) and agree who drops into and empties which folder before using it.
- **Moving, renaming or reorganizing files the other party can see is publishing too.** Show the user the list of what will move and where before you touch anything, even when each move seems harmless.
- **Never trash or overwrite** anything the other party may rely on. A file you created by mistake a moment ago may be trashed (the trash keeps it for 30 days); anything older is the user's call.

## Documents that cross by email

The seam, the naming and the record hold for email as they do for a drive.

- **Before you attach,** check the document against the seam, as you would before dropping it on a drive. Name it by the naming rule. The Gmail connector attaches a file from your workspace intact, so a document can go from a drive to an email without the user's hands.
- **What the other side sent by email** and the exchange needs (a signed copy, an invoice, a notary's list) gets filed where the exchange keeps its documents: download the attachment, upload it to the drive or the desk, and check it arrived whole before you rely on the copy. Drive reports a file's size but no checksum: compare the size at least, and for anything that matters, download the uploaded copy back and compare it with the original.
- **Share only what was asked for,** especially with a notary or an accountant: send what they listed, not the whole file.

## Keeping track

- **Every crossing gets an event record** (`xo:memory`): what document, which direction, on what date, and why it matters. That's the exchange's history, searchable later ("when did we send the inspection report?").
- **Anything waiting on the other side** goes on the Ledger as a todo, so it comes up until it arrives.
