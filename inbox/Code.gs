/**
 * Shadow5S submissions inbox (Google Apps Script web app).
 *
 * Contributors send tools from the Shadow5S app. Each submission is saved as a
 * JSON file in a Google Drive folder ("Shadow5S submissions") on the owner's
 * account, and the owner gets an email. The owner reviews submissions in the
 * app's Inbox, using an owner key that only the owner's devices know.
 *
 * Setup (about 10 minutes, see inbox/README.md):
 *   1. script.google.com → New project → paste this file → Save.
 *   2. Run setup() once and allow the permissions. Copy the owner key from the log.
 *   3. Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 *   4. Put the web app URL in welcome.json ("inboxUrl") and the owner key in the app.
 *
 * © 2026 BABIN.SPACE. Part of Shadow5S.
 */
const FOLDER = 'Shadow5S submissions';
const APP_URL = 'https://shadow5s.babin.space/#inbox';
const MAX_BYTES = 15000000;   // one submission, photos included
const MAX_TOOLS = 30;         // tools per submission
const DAILY_CAP = 300;        // submissions per day, a simple spam brake

function setup() {
  const p = PropertiesService.getScriptProperties();
  let key = p.getProperty('OWNER_KEY');
  if (!key) {
    key = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 40);
    p.setProperty('OWNER_KEY', key);
  }
  sub_('pending'); sub_('done');
  Logger.log('Owner key, paste it into Shadow5S → Library → Library owner settings → Inbox key:\n' + key);
  return key;
}

function doGet() { return out_({ ok: true, app: 'shadow5s-inbox' }); }

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > MAX_BYTES) return out_({ ok: false, error: 'This submission is too large. Send fewer tools or photos at a time.' });
    const b = JSON.parse(raw);
    if (b.action === 'submit') return out_(submit_(b));
    if (b.action === 'status') return out_(status_(b));
    const key = PropertiesService.getScriptProperties().getProperty('OWNER_KEY');
    if (!key || typeof b.key !== 'string' || b.key !== key) return out_({ ok: false, error: 'not_allowed' });
    if (b.action === 'list') return out_(list_());
    if (b.action === 'get') return out_(get_(b.id));
    if (b.action === 'resolve') return out_(resolve_(b));
    if (b.action === 'resolve_link') return out_(resolveLink_(b.url));
    return out_({ ok: false, error: 'unknown action' });
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  }
}

/* ---------- contributor actions ---------- */
function submit_(b) {
  const from = clean_(b.from, 80);
  const tools = Array.isArray(b.tools) ? b.tools : [];
  if (b.app !== 'shadow-board' || !from) return { ok: false, error: 'Missing name or app.' };
  if (!tools.length || tools.length > MAX_TOOLS) return { ok: false, error: 'Send between 1 and ' + MAX_TOOLS + ' tools at a time.' };
  const ok = tools.every(function (t) {
    return t && typeof t === 'object' && /^[A-Za-z0-9_-]{1,60}$/.test(t.id || '') && clean_(t.name, 200) && typeof t.pts === 'string' && t.pts.length < 200000;
  });
  if (!ok) return { ok: false, error: 'One of the tools is incomplete.' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const cache = CacheService.getScriptCache(), day = 'n' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMdd');
    const n = +(cache.get(day) || 0);
    if (n >= DAILY_CAP) return { ok: false, error: 'The inbox is full for today. Please try again tomorrow.' };
    cache.put(day, String(n + 1), 21600 * 4);
    const now = new Date(), names = tools.map(function (t) { return clean_(t.name, 200); });
    const body = { app: 'shadow-board', kind: 'submission', version: 2, from: from, contact: clean_(b.contact, 120), submitted: now.toISOString(), tools: tools };
    const file = sub_('pending').createFile(Utilities.formatDate(now, 'UTC', 'yyyyMMdd-HHmmss') + '_' + from.replace(/[^A-Za-z0-9]+/g, '_').slice(0, 40) + '.json', JSON.stringify(body), 'application/json');
    file.setDescription(JSON.stringify({ from: from, count: tools.length, names: names.slice(0, 12), submitted: now.toISOString() }));
    const st = {}; tools.forEach(function (t) { st['S_' + t.id] = 'pending'; });
    PropertiesService.getScriptProperties().setProperties(st);
    try {
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        subject: 'Shadow5S: ' + tools.length + ' tool' + (tools.length > 1 ? 's' : '') + ' from ' + from,
        body: from + ' shared ' + tools.length + ' tool' + (tools.length > 1 ? 's' : '') + ' with the Shadow5S library:\n\n- ' + names.join('\n- ') +
          (body.contact ? '\n\nContact: ' + body.contact : '') + '\n\nReview them in the app: ' + APP_URL
      });
    } catch (mailErr) { /* the submission is saved even if the email fails */ }
    return { ok: true, id: file.getId() };
  } finally { lock.releaseLock(); }
}

function status_(b) {
  const ids = (Array.isArray(b.ids) ? b.ids : []).filter(function (id) { return /^[A-Za-z0-9_-]{1,60}$/.test(id); }).slice(0, 300);
  const p = PropertiesService.getScriptProperties(), out = {};
  ids.forEach(function (id) { const v = p.getProperty('S_' + id); if (v) out[id] = v; });
  return { ok: true, status: out };
}

/* ---------- owner actions (need the owner key) ---------- */
function list_() {
  const it = sub_('pending').getFiles(), items = [];
  while (it.hasNext()) {
    const f = it.next(); let d = {};
    try { d = JSON.parse(f.getDescription() || '{}'); } catch (e) {}
    items.push({ id: f.getId(), from: d.from || '', count: d.count || 0, names: d.names || [], submitted: d.submitted || f.getDateCreated().toISOString(), size: f.getSize() });
  }
  items.sort(function (a, b) { return a.submitted < b.submitted ? -1 : 1; });
  return { ok: true, items: items };
}

function get_(id) {
  const f = pendingFile_(id);
  return { ok: true, submission: JSON.parse(f.getBlob().getDataAsString()) };
}

function resolve_(b) {
  const f = pendingFile_(b.id), dec = b.decisions || {}, st = {};
  Object.keys(dec).forEach(function (tid) {
    if (/^[A-Za-z0-9_-]{1,60}$/.test(tid) && (dec[tid] === 'approved' || dec[tid] === 'rejected')) st['S_' + tid] = dec[tid];
  });
  PropertiesService.getScriptProperties().setProperties(st);
  f.moveTo(sub_('done'));
  return { ok: true };
}

/* Expand a short Amazon link (a.co, amzn.to) to its product page, for the Lean Store. */
function resolveLink_(u) {
  let url = String(u || '').trim();
  for (let i = 0; i < 6; i++) {
    if (!/^https:\/\/((www|smile)\.)?(a\.co|amzn\.to|amzn\.eu|amzn\.com|amazon\.com)\//i.test(url)) return { ok: false, error: 'That is not an Amazon link.' };
    const m = url.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:[\/?#]|$)/i);
    if (m) { const a = m[1].toUpperCase(); return { ok: true, asin: a, url: 'https://www.amazon.com/dp/' + a }; }
    const r = UrlFetchApp.fetch(url, { followRedirects: false, muteHttpExceptions: true });
    const h = r.getHeaders(), loc = h.Location || h.location;
    if (!loc) break;
    url = /^https?:/i.test(loc) ? loc.replace(/^http:/i, 'https:') : 'https://www.amazon.com' + loc;
  }
  return { ok: false, error: 'Could not find the product in that link. Open it and copy the full amazon.com address instead.' };
}

/* ---------- helpers ---------- */
function pendingFile_(id) {
  if (!/^[A-Za-z0-9_-]{10,120}$/.test(id || '')) throw new Error('Bad submission id.');
  const f = DriveApp.getFileById(id), parents = f.getParents(), pend = sub_('pending').getId();
  let inPending = false; while (parents.hasNext()) if (parents.next().getId() === pend) inPending = true;
  if (!inPending) throw new Error('That submission was already handled.');
  return f;
}
function root_() { const it = DriveApp.getFoldersByName(FOLDER); return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER); }
function sub_(name) { const r = root_(), it = r.getFoldersByName(name); return it.hasNext() ? it.next() : r.createFolder(name); }
function clean_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
