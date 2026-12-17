# Setting up XO Contacts

A one-time setup, about ten minutes, done together: you build the Sheet, the user installs the script under their own Google account. Explain it to the user in a sentence first: Claude has no Google Contacts connector, so this Sheet gives you a daily copy of their contacts and a way to update them, while Google Contacts stays their address book.

## 1. Build the Sheet (you)

With the Drive and Sheets connectors, in the user's `XO` folder (`xo:memory`):

1. Create a spreadsheet titled `XO Contacts` with the XO folder as parent. Set its time zone and locale to the user's (`updateSpreadsheetProperties`).
2. Rename the first tab `README` and add three tabs, header row frozen:
    - `Contacts` (16 columns, first three frozen): `resource_name`, `etag`, `display_name`, `given_name`, `family_name`, `organization`, `job_title`, `emails`, `phones`, `addresses`, `urls`, `labels`, `notes`, `xo` (the agent's notes), `birthday`, `updated_at`.
    - `Outbox` (11 columns): `id`, `requested_at`, `requested_by`, `action`, `resource_name`, `etag`, `field`, `value`, `status`, `processed_at`, `result`. Dropdowns, not strict: `action` (UPDATE, CREATE, ADD_LABEL) and `status` (DONE, REFUSED, ERROR).
    - `Log` (6 columns): `run_at`, `trigger`, `contacts_synced`, `outbox_done`, `outbox_refused`, `errors`.
3. Format the data rows of `Contacts` and `Outbox` as plain text, and style the header rows so a person can read the tabs comfortably (a dark fill, white bold text, widths that fit).
4. In `README`, two columns: what the file is, the role of each tab, the outbox actions and statuses, that the `Contacts` tab is never edited by hand, that the file holds the whole address book and must not be shared, and who owns it.

## 2. Install the script (the user, guided)

Send the user `scripts/Code.gs` from this skill's folder as a file, then walk them through:

1. Open XO Contacts → **Extensions → Apps Script**. Name the project `XO Contacts`, and replace the contents of `Code.gs` with the file.
2. Enable the People API advanced service. The **Services (+)** dialog sometimes doesn't open (several Google accounts signed in, or a pop-up blocker); the manifest route always works: **Project Settings (⚙)** → tick *Show "appsscript.json" manifest file in editor*, then replace `appsscript.json` with the block below (set the user's time zone) and save.
3. Select the `setup` function → **Run** → authorize with the user's own account. If Google warns that the app isn't verified: Advanced → continue; it's their own script.
4. Reload the Sheet: an **XO** menu appears (Sync contacts now, Process outbox now).

```json
{
  "timeZone": "America/Toronto",
  "dependencies": {
    "enabledAdvancedServices": [
      { "userSymbol": "People", "serviceId": "peopleapi", "version": "v1" }
    ]
  },
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8"
}
```

`setup()` installs one daily trigger at 04:00 (the outbox first, then the full sync) and runs it once. A single quiet run a day keeps the script well clear of Google's limits; the XO menu covers anything urgent. If authorization misbehaves, have the user open the Sheet in a private window signed in only to the account that owns their contacts, and run `setup` again.

## 3. Check it (you)

- `Log` has a `sync` row with a contact count and no errors; the `Contacts` tab has that many rows.
- If the user wants, test the outbox with a real, harmless change, such as filling the `xo` field of a contact you both know.
- Write a `decision` record (`xo:memory`) that XO Contacts is set up, with the date.

## Repairing it

- **No new `Log` rows:** the triggers are gone. Have the user run `setup` again from the script editor.
- **`ERROR` rows mentioning authorization:** the user's grant expired or was revoked; running `setup` again re-authorizes.
- **A new script version** (this skill's `scripts/Code.gs` changed): the user replaces `Code.gs` and saves; triggers survive a code change.
