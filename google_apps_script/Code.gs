/**
 * DEMA São Tomé e Príncipe: collect everyone's answers in this Google Sheet.
 * Paste into Extensions > Apps Script of an empty Google Sheet, then Deploy > New deployment >
 * Web app, Execute as: Me, Who has access: Anyone. Copy the /exec address into config.js.
 *
 * Tabs:
 *   Raw responses  one row per person, round and indicator, exactly as sent (latest answer of that person)
 *   Actions        one row per action, with the person who wrote it
 *   Group results  Initial rating per group: most frequent phase of its members; tie = lowest   (rebuilt automatically)
 *   Overall        Initial rating overall: most frequent group result; tie = lowest             (rebuilt automatically)
 *   Agreed (Consulted)  the value agreed in plenary, entered by the facilitator (group PLENARY in Raw responses),
 *                  next to the Initial overall result                                          (rebuilt automatically)
 *   Answer log     every rating as it arrived, including earlier answers a person later changed (never overwritten)
 * Do not edit Group results or Overall by hand: they are rewritten after every answer.
 * Menu "DEMA > Recalculate results" rebuilds them after you correct Raw responses by hand.
 */
const RCOLS = ['Group', 'Person', 'Round', 'Indicator', 'Name', 'Phase', 'Phase label', 'Evidence', 'Updated'];
const ACOLS = ['Group', 'Person', 'ActionId', 'Indicator', 'Action', 'Priority', 'Lead partner', 'Contributors', 'Resources', 'Timeframe', 'Status', 'Notes', 'Updated', 'Deleted'];
const GCOLS = ['Group', 'Round', 'Indicator', 'Name', 'Group phase', 'Phase label', 'Rule', 'Votes', 'Number of votes', 'Spread', 'Evidence'];
const OCOLS = ['Round', 'Indicator', 'Name', 'Overall phase', 'Phase label', 'Rule', 'Group phases', 'Number of groups', 'Spread'];
const AGCOLS = ['Indicator', 'Name', 'Agreed phase (Consulted)', 'Phase label', 'Justification', 'Initial overall phase', 'Initial group results', 'Updated'];
const AGREED = 'plenary';   // reserved group of the facilitator's agreed (Consulted) values
const PH = ['Not yet rated', 'Incomplete, ad hoc', 'Recognized but reactive', 'Managed and defined', 'Controlled, optimizing', 'State of the art, transformational'];   // as in the workbook's Maturity Matrix
const norm = s => String(s || '').trim().replace(/\s+/g, ' ');
const low = s => norm(s).toLowerCase();

function onOpen() {
  SpreadsheetApp.getUi().createMenu('DEMA').addItem('Recalculate results', 'recalc').addSeparator()
    .addItem('Set workshop code (participants)', 'setWorkshopCode').addItem('Set facilitator code', 'setFacilitatorCode')
    .addItem('Show codes', 'showCodes').addToUi();
}

// Access codes, kept in this script's properties (not in the code, which is public on GitHub).
// Workshop code: needed to send or read answers. Facilitator code: needed to enter agreed (Consulted)
// values and to read every group's answers. No code set = no check.
const props_ = () => PropertiesService.getScriptProperties();
function setCode_(prop, what, who) {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('DEMA', 'New ' + what + ' (at least 4 characters). Leave empty to switch the check off.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const v = norm(r.getResponseText());
  if (v && v.length < 4) { ui.alert('Use at least 4 characters.'); return; }
  if (v) props_().setProperty(prop, v); else props_().deleteProperty(prop);
  ui.alert(v ? 'Saved. Give this code to ' + who + '.' : 'Check switched off.');
}
function setWorkshopCode() { setCode_('PCODE', 'workshop code for participants', 'the participants'); }
function setFacilitatorCode() { setCode_('FCODE', 'facilitator code', 'the facilitator only'); }
function showCodes() {
  SpreadsheetApp.getUi().alert('Workshop code: ' + (props_().getProperty('PCODE') || '(none: anyone with the link can send answers)') +
    '\nFacilitator code: ' + (props_().getProperty('FCODE') || '(none)'));
}
// Throws if the workshop code is wrong; returns whether the facilitator code is right.
function auth_(key, fkey) {
  const pc = props_().getProperty('PCODE'), fc = props_().getProperty('FCODE');
  if (pc && low(key) !== low(pc)) throw new Error('wrong workshop code');
  return !fc || low(fkey) === low(fc);
}

function sheet_(name, cols) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Insert or update rows. key = column indexes that identify a row (compared without case); column t holds the timestamp (newest wins).
function upsert_(sh, cols, rows, key, t) {
  if (!rows || !rows.length) return;
  const data = sh.getDataRange().getValues();
  const idx = {};
  for (let i = 1; i < data.length; i++) idx[key.map(k => low(data[i][k])).join('|')] = i + 1;
  rows.forEach(r => {
    r = cols.map((_, c) => (r[c] === undefined || r[c] === null) ? '' : String(r[c]).slice(0, 5000));
    const k = key.map(c => low(r[c])).join('|'), at = idx[k];
    if (at) {
      if (String(data[at - 1][t]) <= r[t]) { sh.getRange(at, 1, 1, cols.length).setValues([r]); data[at - 1] = r; }
    } else { sh.appendRow(r); idx[k] = sh.getLastRow(); data.push(r); }
  });
}

// Same rule as rules.js: most frequent phase, tie = lowest. 0 = not rated and -1 = prefer not are not votes.
function consensus_(values) {
  const v = values.map(Number).filter(x => x >= 1 && x <= 5);
  const pn = values.some(x => Number(x) === -1);
  if (!v.length) return { phase: pn ? -1 : 0, n: 0, rule: pn ? 'prefer not to rate' : 'no votes' };
  const c = {}; v.forEach(x => c[x] = (c[x] || 0) + 1);
  const max = Math.max.apply(null, Object.values(c)), top = Object.keys(c).filter(k => c[k] === max).map(Number);
  const phase = Math.min.apply(null, top);
  const rule = v.length === 1 ? 'single vote' : Object.keys(c).length === 1 ? 'unanimous' : top.length > 1 ? 'tie, lowest taken' : 'most frequent';
  return { phase: phase, n: v.length, rule: rule, spread: Math.max.apply(null, v) - Math.min.apply(null, v) };
}
const parse_ = p => p === 'Prefer not to rate' ? -1 : (Number(p) || 0);
const txt_ = p => p === -1 ? 'Prefer not to rate' : p > 0 ? String(p) : '';
const lab_ = p => p > 0 ? PH[p] : p === -1 ? 'Prefer not to rate' : 'Not yet rated';

function recalc() {
  const all = sheet_('Raw responses', RCOLS).getDataRange().getDisplayValues().slice(1).filter(r => r[0]);
  const raw = all.filter(r => low(r[0]) !== AGREED && r[2] === 'Initial');   // participants' Initial ratings
  const agreed = all.filter(r => low(r[0]) === AGREED && r[2] === 'Consulted');
  const groups = {}, names = {}, inds = {};
  raw.forEach(r => {
    const g = norm(r[0]); if (!groups[low(g)]) groups[low(g)] = { name: g, rows: [] };
    groups[low(g)].rows.push(r); names[r[3]] = r[4]; inds[r[3]] = 1;
  });
  const gl = Object.keys(groups).map(k => groups[k].name).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const ids = Object.keys(inds).sort();
  const G = [], O = [];
  ['Initial'].forEach(round => ids.forEach(id => {
    const gres = [];
    gl.forEach(g => {
      const v = groups[low(g)].rows.filter(r => r[2] === round && r[3] === id);
      if (!v.length) return;
      const c = consensus_(v.map(r => parse_(r[5])));
      gres.push([g, c.phase]);
      G.push([g, round, id, names[id], txt_(c.phase), lab_(c.phase), c.rule, v.map(r => norm(r[1]) + ': ' + (r[5] || '–')).join('; '), c.n, c.n > 1 ? c.spread : '',
        v.filter(r => norm(r[7])).map(r => norm(r[1]) + ' (' + (r[5] || '–') + '): ' + norm(r[7])).join('\n')]);
    });
    if (!gres.length) return;
    const c = consensus_(gres.map(x => x[1]));
    O.push([round, id, names[id], txt_(c.phase), lab_(c.phase), c.rule, gres.map(x => x[0] + ': ' + (txt_(x[1]) || '–')).join('; '), c.n, c.n > 1 ? c.spread : '']);
  }));
  write_('Group results', GCOLS, G);
  write_('Overall', OCOLS, O);
  const ov = {}; O.forEach(o => ov[o[1]] = o);
  const AG = agreed.sort((a, b) => a[3].localeCompare(b[3], undefined, { numeric: true }))
    .map(r => [r[3], r[4], r[5], r[6], r[7], ov[r[3]] ? ov[r[3]][3] : '', ov[r[3]] ? ov[r[3]][6] : '', r[8]]);
  write_('Agreed (Consulted)', AGCOLS, AG);
}
function write_(name, cols, rows) {
  const sh = sheet_(name, cols);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, cols.length).clearContent();
  if (rows.length) sh.getRange(2, 1, rows.length, cols.length).setValues(rows.map(r => r.map(x => String(x))));
}

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const p = JSON.parse(e.postData.contents);
    const fac = auth_(p.key, p.fkey);
    if (low(p.group) === AGREED && !fac) throw new Error('wrong facilitator code');
    if (!p.group || !p.person || String(p.group).length > 60 || String(p.person).length > 60) throw new Error('missing group or person');
    const own = rows => (rows || []).filter(r => low(r[0]) === low(p.group) && low(r[1]) === low(p.person)).slice(0, 400);
    const rr = own(p.ratings);
    if (rr.length) {   // full history: append, never overwrite
      const lg = sheet_('Answer log', RCOLS.concat(['Received']));
      const at = new Date().toISOString();
      lg.getRange(lg.getLastRow() + 1, 1, rr.length, RCOLS.length + 1).setValues(rr.map(r => RCOLS.map((_, c) => String(r[c] == null ? '' : r[c]).slice(0, 5000)).concat([at])));
    }
    upsert_(sheet_('Raw responses', RCOLS), RCOLS, rr, [0, 1, 2, 3], 8);
    upsert_(sheet_('Actions', ACOLS), ACOLS, own(p.actions), [0, 2], 12);
    if ((p.ratings || []).length) recalc();
    return out_({ ok: true });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}

function doGet(e) {
  const q = (e && e.parameter) || {};
  let fac;
  try { fac = auth_(q.key, q.fkey); } catch (err) { return out_({ ok: false, error: err.message }); }
  if (q.check) return out_({ ok: true, facilitator: fac });
  if (!q.group && !fac) return out_({ ok: false, error: 'wrong facilitator code' });   // all groups: facilitator only
  const g = e && e.parameter && e.parameter.group;
  const read = (name, cols) => sheet_(name, cols).getDataRange().getDisplayValues().slice(1)
    .map(r => Object.fromEntries(cols.map((c, i) => [c, r[i]])))
    .filter(o => o.Group && (!g || low(o.Group) === low(g) || low(o.Group) === AGREED));   // a group also receives the agreed values
  return out_({ ratings: read('Raw responses', RCOLS), actions: read('Actions', ACOLS) });
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
