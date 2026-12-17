---
name: contacts
description: How the agent finds and updates the user's Google Contacts through the XO Contacts sheet, a daily read replica with an outbox, because Claude has no Google Contacts connector. Read before looking up anyone's email, phone or address, before writing to or texting someone, before adding or changing a contact, and when setting XO Contacts up for a new user. Not for dated facts about a person (xo:memory people records).
---

# XO Contacts

Claude has no Google Contacts connector, and the user's contacts must stay in Google Contacts: it's their address book, on their phone, and the one source of truth for both of you. XO Contacts is the workaround: a Sheet in the user's XO folder, kept in step with Google Contacts by an Apps Script running under the user's own Google authorization.

- **`Contacts` tab: a read replica.** The script rewrites it in full once a day and after every change it applies. You read it with the Sheets connector.
- **`Outbox` tab: how you write.** You append a request; the script applies it in Google Contacts at its daily 04:00 run (or at once, when the user runs XO > Process outbox now) and fills in the outcome.
- **`Log` tab:** one row per script run.

## Rules

- **Google Contacts is the source of truth; the Sheet is a cache.** Never edit the `Contacts` tab, never keep a second list of people elsewhere, and never tell the user something is changed until its outbox row says `DONE`.
- **Find it by name:** the Sheet titled `XO Contacts` whose parent is the `XO` folder (`xo:memory`). Never store its id.
- **Look before you ask.** Before asking the user for someone's email, phone or address, search the `Contacts` tab. Search every likely word (first name, last name, company), since it matches text, not meaning.
- **Your notes go in the contact's `xo` field,** a custom field the user sees on the contact card. The name is the same for every agent, whatever its persona calls it. Never write the user's own Notes field.
- **Keep the `xo` field short and current:** who this is to the user, how to reach or order from them, the preference that matters. It's a card, not a diary: history goes to your record (`xo:memory`, people), and the field is rewritten whole, so carry over what still holds.
- **Coordinates live in Contacts; facts live in your record.** A phone, an email, an address, a website, a preferred supplier: Contacts. What someone said on a given day, a decision about them: a `person` record.
- **Ask before creating a contact,** unless the user already asked for it. Updating the `xo` field of an existing contact, or fixing a coordinate the person gave you themselves, is routine: do it and say so in one line.
- **One outbox row per change,** carrying the `etag` you read. A `REFUSED` row means the contact changed since: read the `Contacts` tab again and write a new row; never edit a processed row.
- **No XO Contacts yet?** Offer once to set it up (BIOS boot), and work without it meanwhile: ask the user for what you need.

## Routing

| When you are… | Read |
|---|---|
| setting up XO Contacts for a user (first time, or repairing it) | `references/setup.md` |
| writing an outbox row: actions, fields, the `CREATE` format, statuses | `references/outbox.md` |
| looking up a contact | the rules above, then the `Contacts` tab: one row per contact, columns `resource_name`, `etag`, `display_name`, `given_name`, `family_name`, `organization`, `job_title`, `emails`, `phones`, `addresses`, `urls`, `labels`, `notes`, `xo`, `birthday`, `updated_at`; lists read `type: value \| type: value` |

The script itself is `scripts/Code.gs` in this skill's folder. Nothing runs at boot: `xo:memory`'s bootstrap looks for the Sheet, and the BIOS offers the setup when it's missing.
