/**
 * XO Contacts: a read replica of Google Contacts, plus an outbox for changes.
 *
 * Bound to the "XO Contacts" Sheet in the user's XO folder. Needs the People API
 * advanced service (identifier "People"). Run setup() once from the editor.
 * Source of truth: the XO plugin, xo:contacts skill, scripts/Code.gs.
 * Owned by the user.
 */

const PERSON_FIELDS = [
  'names', 'emailAddresses', 'phoneNumbers', 'addresses', 'organizations',
  'biographies', 'urls', 'memberships', 'userDefined', 'birthdays', 'metadata',
].join(',');

const XO_KEY = 'xo';   // the agent's custom field on each contact, whatever the agent's name
const TAB = { contacts: 'Contacts', outbox: 'Outbox', log: 'Log' };
const CONTACT_COLUMNS = 16; // A:P
const OUTBOX_COLUMNS = 11;  // A:K
// Outbox columns, 0-based.
const O = { id: 0, requestedAt: 1, requestedBy: 2, action: 3, resource: 4, etag: 5,
            field: 6, value: 7, status: 8, processedAt: 9, result: 10 };

// ---------------------------------------------------------------- entry points

function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailyRun').timeBased().atHour(4).everyDays(1).create();
  dailyRun();
}

// Once a day: apply the pending outbox requests, then refresh the replica.
// One quiet run a day; the XO menu applies urgent requests on demand.
function dailyRun() {
  processOutbox();
  dailySync();
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('XO')
    .addItem('Sync contacts now', 'dailySync')
    .addItem('Process outbox now', 'processOutbox')
    .addToUi();
}

function dailySync() {
  withLock_(() => {
    const count = syncContacts_();
    log_('sync', count, 0, 0, '');
  });
}

function processOutbox() {
  withLock_(() => {
    const sheet = sheet_(TAB.outbox);
    const last = sheet.getLastRow();
    if (last < 2) return;
    const rows = sheet.getRange(2, 1, last - 1, OUTBOX_COLUMNS).getValues();
    let done = 0, refused = 0;
    const errors = [];
    const groups = { cache: null };

    rows.forEach((row, i) => {
      if (String(row[O.status]).trim() !== '' || String(row[O.action]).trim() === '') return;
      let status, result;
      try {
        [status, result] = applyRequest_(row, groups);
      } catch (e) {
        status = 'ERROR';
        result = String(e && e.message ? e.message : e).slice(0, 500);
      }
      if (status === 'DONE') done++;
      else if (status === 'REFUSED') refused++;
      else errors.push(`row ${i + 2}: ${result}`);
      sheet.getRange(i + 2, O.status + 1, 1, 3)
        .setValues([[status, nowText_(), text_(result)]]);
    });

    if (done + refused + errors.length === 0) return;
    const count = done > 0 ? syncContacts_() : '';
    log_('outbox', count, done, refused, errors.join(' ; ').slice(0, 1000));
  });
}

// ---------------------------------------------------------------- outbox

function applyRequest_(row, groups) {
  const action = String(row[O.action]).trim().toUpperCase();
  const resource = String(row[O.resource]).trim();
  const etag = String(row[O.etag]).trim();
  const field = String(row[O.field]).trim().toLowerCase();
  const value = String(row[O.value]);

  if (action === 'CREATE') {
    let spec;
    try { spec = JSON.parse(value); } catch (e) { return ['REFUSED', 'value is not valid JSON']; }
    const person = buildPerson_(spec);
    const created = People.People.createContact(person, { personFields: 'names,metadata' });
    return ['DONE', `created ${created.resourceName}`];
  }

  if (!resource.startsWith('people/')) return ['REFUSED', 'resource_name missing or invalid'];
  if (!etag) return ['REFUSED', 'etag missing'];

  const current = People.People.get(resource, { personFields: PERSON_FIELDS });
  if (current.etag !== etag) return ['REFUSED', 'contact changed since it was read; read again'];

  if (action === 'ADD_LABEL') {
    const name = value.trim();
    if (!name) return ['REFUSED', 'label name missing'];
    const group = findOrCreateGroup_(name, groups);
    People.ContactGroups.Members.modify({ resourceNamesToAdd: [resource] }, group);
    return ['DONE', `added to label ${name}`];
  }

  if (action !== 'UPDATE') return ['REFUSED', `unknown action ${action}`];

  const patch = { etag: current.etag };
  let mask;
  switch (field) {
    case 'xo': {
      const others = (current.userDefined || []).filter(u => u.key !== XO_KEY);
      patch.userDefined = value.trim() ? others.concat([{ key: XO_KEY, value: value }]) : others;
      mask = 'userDefined';
      break;
    }
    case 'organization': {
      const [name, title] = value.split('/').map(s => s.trim());
      patch.organizations = name || title ? [{ name: name || '', title: title || '' }] : [];
      mask = 'organizations';
      break;
    }
    case 'phones':
      patch.phoneNumbers = parseList_(value).map(([type, v]) => ({ type, value: v }));
      mask = 'phoneNumbers';
      break;
    case 'emails':
      patch.emailAddresses = parseList_(value).map(([type, v]) => ({ type, value: v }));
      mask = 'emailAddresses';
      break;
    case 'urls':
      patch.urls = parseList_(value).map(([type, v]) => ({ type, value: v }));
      mask = 'urls';
      break;
    default:
      return ['REFUSED', `field ${field} is not writable (xo, organization, phones, emails, urls)`];
  }
  const updated = People.People.updateContact(patch, resource, {
    updatePersonFields: mask, personFields: 'metadata',
  });
  return ['DONE', `updated ${mask}; new etag ${updated.etag}`];
}

function buildPerson_(spec) {
  const p = {};
  if (spec.givenName || spec.familyName) {
    p.names = [{ givenName: spec.givenName || '', familyName: spec.familyName || '' }];
  }
  if (spec.organization || spec.title) {
    p.organizations = [{ name: spec.organization || '', title: spec.title || '' }];
  }
  if (spec.phones) p.phoneNumbers = spec.phones.map(x => ({ type: x.type || 'work', value: x.value }));
  if (spec.emails) p.emailAddresses = spec.emails.map(x => ({ type: x.type || 'work', value: x.value }));
  if (spec.urls) p.urls = spec.urls.map(x => ({ type: x.type || 'homePage', value: x.value }));
  if (spec.addresses) {
    p.addresses = spec.addresses.map(x => ({ type: x.type || 'work', formattedValue: x.value }));
  }
  if (spec.xo) p.userDefined = [{ key: XO_KEY, value: spec.xo }];
  if (!p.names && !p.organizations) throw new Error('CREATE needs givenName/familyName or organization');
  return p;
}

function findOrCreateGroup_(name, groups) {
  if (!groups.cache) groups.cache = listGroups_();
  for (const [resource, groupName] of Object.entries(groups.cache)) {
    if (groupName.toLowerCase() === name.toLowerCase()) return resource;
  }
  const created = People.ContactGroups.create({ contactGroup: { name } });
  groups.cache[created.resourceName] = created.name;
  return created.resourceName;
}

// "type: value | type: value" -> [[type, value], ...]; a bare value gets type "other".
function parseList_(text) {
  return text.split('|').map(s => s.trim()).filter(Boolean).map(item => {
    const m = item.match(/^([A-Za-z]+)\s*:\s*(.+)$/);
    return m ? [m[1].toLowerCase(), m[2].trim()] : ['other', item];
  });
}

// ---------------------------------------------------------------- sync

function syncContacts_() {
  const groupNames = listGroups_();
  const rows = [];
  let pageToken;
  do {
    const resp = People.People.Connections.list('people/me', {
      personFields: PERSON_FIELDS, pageSize: 1000, pageToken: pageToken,
    });
    (resp.connections || []).forEach(p => rows.push(toRow_(p, groupNames)));
    pageToken = resp.nextPageToken;
  } while (pageToken);

  rows.sort((a, b) => a[2].localeCompare(b[2], 'fr'));
  const sheet = sheet_(TAB.contacts);
  const last = sheet.getLastRow();
  if (last >= 2) sheet.getRange(2, 1, last - 1, CONTACT_COLUMNS).clearContent();
  if (rows.length) {
    if (sheet.getMaxRows() < rows.length + 1) {
      sheet.insertRowsAfter(sheet.getMaxRows(), rows.length + 1 - sheet.getMaxRows());
    }
    const range = sheet.getRange(2, 1, rows.length, CONTACT_COLUMNS);
    range.setNumberFormat('@');
    range.setValues(rows.map(r => r.map(text_)));
  }
  return rows.length;
}

function toRow_(p, groupNames) {
  const name = (p.names || [])[0] || {};
  const org = (p.organizations || [])[0] || {};
  const join = (items, fn) => (items || []).map(fn).filter(Boolean).join(' | ');
  const typed = x => (x.value ? (x.type ? `${x.type}: ${x.value}` : x.value) : '');
  const labels = (p.memberships || [])
    .map(m => m.contactGroupMembership && groupNames[m.contactGroupMembership.contactGroupResourceName])
    .filter(Boolean).join(' | ');
  const xo = ((p.userDefined || []).find(u => u.key === XO_KEY) || {}).value || '';
  const notes = ((p.biographies || [])[0] || {}).value || '';
  const bday = ((p.birthdays || [])[0] || {}).date;
  const source = ((p.metadata || {}).sources || []).find(s => s.type === 'CONTACT') || {};
  return [
    p.resourceName,
    p.etag,
    name.displayName || org.name || '',
    name.givenName || '',
    name.familyName || '',
    org.name || '',
    org.title || '',
    join(p.emailAddresses, typed),
    join(p.phoneNumbers, typed),
    join(p.addresses, a => (a.formattedValue ? `${a.type || 'other'}: ${a.formattedValue.replace(/\n/g, ', ')}` : '')),
    join(p.urls, typed),
    labels,
    notes,
    xo,
    bday ? [bday.year || '', bday.month, bday.day].filter(x => x !== '').join('-') : '',
    source.updateTime || '',
  ];
}

// Contact group resource name -> display name (user labels only, plus starred).
function listGroups_() {
  const out = {};
  let pageToken;
  do {
    const resp = People.ContactGroups.list({ pageSize: 1000, pageToken: pageToken });
    (resp.contactGroups || []).forEach(g => {
      if (g.groupType === 'USER_CONTACT_GROUP' || g.resourceName === 'contactGroups/starred') {
        out[g.resourceName] = g.formattedName || g.name;
      }
    });
    pageToken = resp.nextPageToken;
  } while (pageToken);
  return out;
}

// ---------------------------------------------------------------- helpers

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try { fn(); } finally { lock.releaseLock(); }
}

function sheet_(name) {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!s) throw new Error(`missing tab ${name}`);
  return s;
}

function log_(trigger, contacts, done, refused, errors) {
  sheet_(TAB.log).appendRow([nowText_(), trigger, contacts, done, refused, text_(errors)]);
}

function nowText_() {
  return Utilities.formatDate(new Date(), 'America/Toronto', "yyyy-MM-dd'T'HH:mm:ssXXX");
}

// Keep strings that look like formulas or numbers as text.
function text_(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}
