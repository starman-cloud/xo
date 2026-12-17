# The outbox

How to ask the script for a change in Google Contacts. Append one row to the `Outbox` tab of XO Contacts with the Sheets connector (`append_values` on `Outbox!A1`), status left empty. The script picks pending rows up once a day, at 04:00, just before its daily sync. When a change can't wait, ask the user to run XO > Process outbox now in the Sheet and fills `status`, `processed_at` and `result`. When at least one change is applied, it resyncs the `Contacts` tab right away.

## Columns

| Column | Write | Notes |
|---|---|---|
| `id` | `OB-NNNN`, four digits, the highest existing plus one | Read the tab first. |
| `requested_at` | local ISO time, `2026-11-26T11:53:00-05:00` | |
| `requested_by` | your name | |
| `action` | `UPDATE`, `CREATE` or `ADD_LABEL` | |
| `resource_name` | from the `Contacts` tab (`people/c123…`) | Empty for `CREATE`. |
| `etag` | from the same `Contacts` row | Empty for `CREATE`. |
| `field` | for `UPDATE` only (below) | |
| `value` | what to write | |
| `status`, `processed_at`, `result` | leave empty | The script's. |

The tab is formatted as text, but the write tools still parse what you send like the Sheets UI: start any value that begins with `+`, `=`, `-` or `@` with an apostrophe (`'+1 418 555 0100`).

## Actions

- **`UPDATE`** sets one field of an existing contact. Fields:
    - `xo`: the agent's custom field. The value replaces it whole; an empty value removes it.
    - `organization`: `Company / Title` (either part may be empty).
    - `phones`, `emails`, `urls`: the full list, `type: value | type: value` (`work: 418-555-0100 | mobile: 418-555-0199`). The list replaces the current one, so read it first and carry over what stays.
    - The user's own `notes` field is never writable.
- **`CREATE`** adds a contact. `value` is a JSON object: `givenName`, `familyName`, `organization`, `title`, `phones`, `emails`, `urls`, `addresses` (each a list of `{"type": …, "value": …}`) and `xo`. It needs a name or an organization. The new contact appears in the `Contacts` tab after the resync.
- **`ADD_LABEL`** adds an existing contact to a label (the user's contact groups), creating the label if it doesn't exist. `value` is the label's name. To create a contact and label it, write the `CREATE` row, wait until it's `DONE`, read its `resource_name` and `etag` from the `Contacts` tab, then write the `ADD_LABEL` row.

## Statuses

| `status` | Meaning | What you do |
|---|---|---|
| empty | pending | Wait for the 04:00 run, or ask the user to run XO > Process outbox now. |
| `DONE` | applied in Google Contacts; `result` says what | Report it to the user if it matters to them. |
| `REFUSED` | nothing written: a stale `etag` (the contact changed since you read it), a missing or invalid field, bad JSON | Read the `Contacts` tab again and write a new row. |
| `ERROR` | Google refused the change; `result` holds its message | Tell the user in one line; don't retry blindly. |

Never edit or delete a processed row: the tab is the record of what was asked and what happened. The `Log` tab shows each run's counts.

## Example

Recording a preferred florist, then labelling it:

```
OB-0001 | … | Ava | CREATE | | | | {"organization": "Fleurs du Quartier", "phones": [{"type": "work", "value": "418-555-0142"}], "urls": [{"type": "homePage", "value": "https://example.com/"}], "xo": "Preferred florist. Order online; the user pays."}
OB-0002 | … | Ava | ADD_LABEL | people/c4567… | %EgcBAj… | | Suppliers
```
