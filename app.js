// DEMA country workspace. Plain JavaScript, no build step.
// Each person rates on their own. Group result = most frequent phase of its members (tie: lowest),
// overall result = most frequent group result (tie: lowest). See rules.js.
// Saving: every change goes to localStorage at once. Sending: unsent items stay in a queue that is
// retried until the Google Sheet confirms them, so a refresh or a lost connection loses nothing.
const PH = ['Not yet rated', ...DEMA.phaseNames];   // phase names exactly as in the workbook's Maturity Matrix
const ITEMS = DEMA.actionItems, ITEM = Object.fromEntries(ITEMS.map(x => [x.code, x]));   // the 26 action items of the workbook (B.1.3 a-f combined)
const itemCode = id => !id ? '' : id.startsWith('B.1.3') ? 'B.1.3' : id;
const QUARTERS = { 'Short (0-6m)': 'Q1–Q2', 'Medium (6-18m)': 'Q3–Q6', 'Long (18m+)': 'Q7–Q8' };   // as in the workbook's Action Plan
const PCOL = ['#E5E7EB','#B9D3EA','#86B3DB','#4F8CC4','#2F6FA8','#1D4F80'];   // ordinal blue ramp, 0 = not rated
const PTXT = p => p >= 3 ? '#FFFFFF' : '#1F2937';   // readable text on each phase colour
const ROUNDS = ['Initial', 'Consulted'];
// Participants give the INITIAL rating. The CONSULTED rating is the value agreed in plenary, entered by the facilitator.
// It is stored like any answer, under this reserved group and person, so the sheet keeps both rounds side by side.
const AGREED = 'PLENARY', AGREED_BY = 'Facilitator';
// Access codes: checked by the sheet script (Code.gs). They are typed in by people, never stored in this public code.
const LOCAL_P = typeof ACCESS_CODE_SHA256 !== 'undefined' ? ACCESS_CODE_SHA256 : '';   // page-side login codes (config.js)
const LOCAL_F = typeof FACILITATOR_CODE_SHA256 !== 'undefined' ? FACILITATOR_CODE_SHA256 : '';
async function sha(t) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join(''); }
const KEYS = () => ({ key: store.get(STORE + ':key', ''), fkey: store.get(STORE + ':fkey', '') });
const withKeys = o => JSON.stringify(Object.assign(KEYS(), o));
const keyQS = () => 'key=' + encodeURIComponent(KEYS().key) + '&fkey=' + encodeURIComponent(KEYS().fkey);
async function checkCode(k, f) {   // asks the sheet whether the codes are right; a script without codes answers with data = accepted
  const r = await (await fetch(SHEET_URL + '?check=1&key=' + encodeURIComponent(k) + '&fkey=' + encodeURIComponent(f || ''), { cache: 'no-store' })).json();
  return { ok: r.ok !== false, facilitator: r.ok !== false && r.facilitator !== false };
}
async function facGate() {
  const c = prompt('Facilitator code'); if (c === null) return;
  if (LOCAL_F && await sha(c.trim()) !== LOCAL_F) { toast('Wrong facilitator code.', true); return; }
  if (!SHEET_URL) { if (!LOCAL_F && c !== FACILITATOR_CODE) { toast('Wrong code.', true); return; } }
  else {
    let w = store.get(STORE + ':key', '');
    if (!w) { w = prompt('Workshop code (the code the participants use)'); if (w === null) return; }
    try { const r = await checkCode(norm(w), c.trim()); if (!r.ok || !r.facilitator) { toast(r.ok ? 'Wrong facilitator code.' : 'Wrong workshop code.', true); return; } }
    catch (e) { toast('Could not check the code. Check the internet and try again.', true); return; }
    store.set(STORE + ':key', norm(w)); store.set(STORE + ':fkey', c.trim());
  }
  store.set(STORE + ':facok', true); setView('all');
}
const isAgreed = x => same(x.Group, AGREED);
const IND = DEMA.indicators, BYID = Object.fromEntries(IND.map(i => [i.id, i]));
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now = () => new Date().toISOString();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const hhmm = d => new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const norm = s => String(s || '').trim().replace(/\s+/g, ' ');
const same = (a, b) => norm(a).toLowerCase() === norm(b).toLowerCase();
const phaseTxt = p => p === -1 ? 'Prefer not to rate' : p > 0 ? p : '';
const parsePhase = p => p === 'Prefer not to rate' ? -1 : +p || 0;

// ---------- storage ----------
let canStore = true;
try { localStorage.setItem('dema-test', '1'); localStorage.removeItem('dema-test'); } catch (e) { canStore = false; $('#nostore').hidden = false; }
if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const key = (g, p) => STORE + ':' + norm(g).toLowerCase() + '|' + norm(p).toLowerCase();

// S = {group, person, round, ratings:{Initial:{id:{phase,evidence,t}},Consulted:{}}, actions:[], sent:{key:t}, peers:[rows of other members]}
let S = null;
let cur = IND[0].id, view = 'join', dimF = '', net = { state: 'idle', last: null, err: '', fails: 0 };
const R = () => S.ratings[S.round] || (S.ratings[S.round] = {});

function save() {
  if (!S) return;
  if (!store.set(key(S.group, S.person), S) && canStore) toast('Could not save on this laptop. Download a backup file now.', true);
  status(); kick();
}

// ---------- group result for the current person ----------
// votes of my group for one indicator: my own (always fresh) + the latest rows of the other members
// Phase that decides the action planning, as in the workbook's Action Matrix: only the Consulted rating
// (agreed in plenary), the same for every group. Not agreed yet = no phase. For B.1.3 a-f the lowest agreed sub-result counts.
function itemPhase(code) {
  const it = ITEM[code]; if (!it) return { phase: 0 };
  const ag = it.members.map(id => S.agreed?.[id]?.phase || 0).filter(p => p > 0);
  return ag.length ? { phase: Math.min(...ag), round: 'Consulted', partial: ag.length < it.members.length } : { phase: 0 };
}
function groupVotes(id, round = S.round) {
  const mine = S.ratings[round]?.[id];
  const v = [{ person: S.person, me: true, phase: mine?.phase || 0 }];
  for (const r of S.peers || []) if (r.Round === round && r.Indicator === id && !same(r.Person, S.person)) v.push({ person: r.Person, phase: parsePhase(r.Phase), evidence: r.Evidence });
  return v;
}
const groupPhase = id => consensus(groupVotes(id).map(x => x.phase));
const members = () => [...new Set([S.person, ...(S.peers || []).map(r => norm(r.Person))].map(x => x.toLowerCase()))].length;

// ---------- status bar ----------
function pendingKeys() {
  if (!S) return [];
  const p = [];
  for (const round of ROUNDS) for (const [id, x] of Object.entries(S.ratings[round] || {})) if (S.sent?.[`R|${round}|${id}`] !== x.t) p.push(`R|${round}|${id}`);
  for (const a of S.actions) if (S.sent?.['A|' + a.id] !== a.t) p.push('A|' + a.id);
  return p;
}
function status() {
  const el = $('#status');
  if (!S || view === 'all' || view === 'join') { el.innerHTML = ''; el.className = 'status'; header(); return; }
  const n = pendingKeys().length;
  let cls, txt, btn = '';
  if (!SHEET_URL) { cls = 'ok'; txt = '<b>Saved on this laptop.</b> At the end, click “Download my answers (Excel)” and give the file to the facilitator.'; }
  else if (!n) { cls = 'ok'; txt = '<b>✓ All saved</b> on this laptop and sent to the facilitator' + (net.last ? ` (${hhmm(net.last)})` : '') + '.'; }
  else if (!navigator.onLine) { cls = 'bad'; txt = `<b>Offline.</b> ${n} answer${n > 1 ? 's are' : ' is'} safe on this laptop and will be sent when the internet is back. Keep working.`; }
  else { cls = 'wait'; txt = `<b>Saved on this laptop.</b> ${n} answer${n > 1 ? 's' : ''} waiting to be sent${net.state === 'sending' ? ', sending…' : net.fails ? ', retrying automatically' : ''}.`; btn = '<button id="sendnow">Send now</button>'; }
  el.className = 'status ' + cls;
  el.innerHTML = `<span class="sdot ${cls}"></span><span>${txt}</span>${btn}<button class="q" data-help="saving" aria-label="Help on saving">?</button>`;
  $('#sendnow')?.addEventListener('click', () => { net.fails = 0; push(); });
  header();
}
function header() {
  $('#who').innerHTML = S ? `<span>${esc(S.group)}</span><b>${esc(S.person)}</b><span class="pill rsw" title="Participants give the Initial rating. The Consulted rating is agreed in plenary and entered by the facilitator.">Initial rating</span>` : '';
  $('#foot').style.display = S && view !== 'all' && view !== 'join' ? '' : 'none';
}
let toastT;
function toast(t, bad) { const e = $('#toast'); e.textContent = t; e.className = 'toast show' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(() => e.className = 'toast', bad ? 6000 : 1800); }

// ---------- help ----------
function help(k) {
  const d = $('#help');
  $('#help-nav').innerHTML = Object.entries(HELP).filter(([x]) => x !== 'facilitator' || view === 'all').map(([x, [t]]) => `<button data-k="${x}" class="${x === k ? 'on' : ''}">${t}</button>`).join('');
  $('#help-text').innerHTML = `<h3>${HELP[k][0]}</h3>` + HELP[k][1];
  $$('#help-nav button').forEach(b => b.onclick = () => help(b.dataset.k));
  if (!d.open) d.showModal();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-help]'); if (b) { e.preventDefault(); help(b.dataset.help); } });
$('#help-close').onclick = () => $('#help').close();
$('#help').addEventListener('click', e => { if (e.target.id === 'help') $('#help').close(); });

// ---------- join ----------
function showJoin() {
  const last = store.get(STORE + ':last', {});
  const gl = (typeof GROUPS !== 'undefined' && GROUPS.length) ? GROUPS : null;
  $('#j-group-box').innerHTML = gl
    ? `<select id="j-group"><option value="">choose your group…</option>${gl.map(g => `<option ${same(g, last.group) ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>`
    : `<input id="j-group" maxlength="40" placeholder="for example: Group 2" autocomplete="off" value="${esc(last.group || '')}">`;
  $('#j-person').value = last.person || '';
  $('#j-code-box').hidden = !SHEET_URL && !LOCAL_P; $('#j-code').value = store.get(STORE + ':key', '');
  setView('join');
}
$('#j-go').onclick = async () => {
  const g = norm($('#j-group').value), p = norm($('#j-person').value);
  if (!g) { $('#j-group').focus(); toast('Choose your group first.', true); return; }
  if (!p) { $('#j-person').focus(); toast('Type your name or initials.', true); return; }
  if (same(g, AGREED)) { toast(`"${AGREED}" is reserved for the agreed ratings. Choose another group name.`, true); return; }
  const c = norm($('#j-code').value);
  if ((SHEET_URL || LOCAL_P) && !c) { $('#j-code').focus(); toast('Type the workshop code from the facilitator.', true); return; }
  if (LOCAL_P && await sha(c) !== LOCAL_P) { $('#j-code').focus(); toast('Wrong workshop code.', true); return; }
  if (LOCAL_P) store.set(STORE + ':key', c);
  if (SHEET_URL) {
    try { if (!(await checkCode(c, '')).ok) { $('#j-code').focus(); toast('Wrong workshop code.', true); return; } }
    catch (e) { if (navigator.onLine) { toast('Could not check the code. Try again in a moment.', true); return; } }   // offline: checked when sending
    store.set(STORE + ':key', c);
  }
  S = store.get(key(g, p), null) || { group: g, person: p, ratings: { Initial: {}, Consulted: {} }, actions: [], sent: {}, peers: [] };
  S.sent = S.sent || {}; S.peers = S.peers || []; S.group = g; S.person = p; S.round = 'Initial';
  store.set(STORE + ':last', { group: g, person: p, round: S.round });
  save(); pull(); setView('rate');
  if (!store.get(STORE + ':seenhelp', false)) { store.set(STORE + ':seenhelp', true); setTimeout(() => help('rating'), 400); }
};
$('#j-person').addEventListener('keydown', e => { if (e.key === 'Enter') $('#j-go').click(); });
$('#j-code').addEventListener('keydown', e => { if (e.key === 'Enter') $('#j-go').click(); });
$('#b-leave').onclick = () => { if (pendingKeys().length && SHEET_URL) push(); S = null; showJoin(); };

// ---------- views ----------
function setView(v) {
  if (v === 'all' && !store.get(STORE + ':facok', false)) { facGate(); return; }
  if (!S && v !== 'join' && v !== 'all') v = 'join';
  view = v;
  $$('.view').forEach(e => e.classList.toggle('show', e.id === 'v-' + v));
  $$('#tabs button').forEach(b => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-current', b.dataset.v === v ? 'page' : 'false'); });
  $('#tabs').style.visibility = v === 'join' ? 'hidden' : 'visible';
  ({ rate: drawRate, profile: drawProfile, actions: drawActions, all: loadAll })[v]?.();
  status(); window.scrollTo(0, 0);
}
$$('#tabs button').forEach(b => b.onclick = () => setView(b.dataset.v));
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) setView(b.dataset.go); });

// ---------- rate ----------
const phaseOf = id => R()[id]?.phase ?? 0;
function drawList() {
  const done = IND.filter(i => phaseOf(i.id)).length;
  $('#prog-bar').style.width = (100 * done / IND.length) + '%';
  $('#prog-txt').textContent = `You rated ${done} of ${IND.length} indicators`;
  $('#dimfilter').innerHTML = `<span class="small muted">Show:</span>` + ['', 'A', 'B', 'C'].map(d => `<button class="chip ${dimF === d ? 'on' : ''}" data-d="${d}" title="${d ? esc(DEMA.dims[d]) : 'All dimensions'}">${d || 'All'}</button>`).join('');
  $$('#dimfilter button').forEach(b => b.onclick = () => { dimF = b.dataset.d; if (dimF && BYID[cur].dim !== dimF) cur = IND.find(i => i.dim === dimF).id; drawRate(); });
  let h = '', d = '';
  for (const i of IND.filter(i => !dimF || i.dim === dimF)) {
    if (i.dim !== d) { d = i.dim; h += `<h3>${d} · ${esc(DEMA.dims[d])}</h3>`; }
    const p = phaseOf(i.id), nr = p === -1, unsent = SHEET_URL && R()[i.id] && S.sent[`R|${S.round}|${i.id}`] !== R()[i.id].t;
    h += `<button data-id="${i.id}" class="${i.id === cur ? 'cur' : ''}" ${i.id === cur ? 'aria-current="true"' : ''}><span class="dot${!p ? ' empty-dot' : ''}" style="background:${nr ? '#6B7280' : PCOL[p]};color:${nr ? '#fff' : PTXT(p)}" title="Your rating: ${nr ? 'not rated by choice' : PH[p]}">${nr ? '–' : p || ''}</span><span class="li-t"><span class="code">${i.id}</span> ${esc(i.name)}</span>${unsent ? '<span class="unsent" title="Saved on this laptop, not sent yet">●</span>' : ''}</button>`;
  }
  $('#ind-list').innerHTML = h;
  $$('#ind-list button').forEach(b => b.onclick = () => { cur = b.dataset.id; drawRate(); if (innerWidth < 820) $('#ind-card').scrollIntoView(); });
}
function groupPanel() {
  const el = $('#grp'); if (!el) return;
  const v = groupVotes(cur), c = consensus(v.map(x => x.phase)), others = v.length - 1;
  if (!SHEET_URL && !others) { el.innerHTML = ''; return; }
  const chip = x => `<span class="vote" title="${esc(x.evidence || '')}"><span class="dot sm${!x.phase ? ' empty-dot' : ''}" style="background:${x.phase === -1 ? '#6B7280' : PCOL[Math.max(0, x.phase)]};color:${x.phase === -1 ? '#fff' : PTXT(x.phase)}">${x.phase === -1 ? '–' : x.phase || ''}</span>${x.me ? '<b>You</b>' : esc(x.person)}</span>`;
  el.innerHTML = `<div class="row-between"><span class="glab">Your group so far (${v.length} ${v.length > 1 ? 'people' : 'person'})</span><button class="q" data-help="group" aria-label="How the group result is decided">?</button></div>
    <div class="votes">${v.map(chip).join('')}</div>
    <div class="gres">Group result: ${c.phase > 0 ? `<span class="dot sm" style="display:inline-grid;vertical-align:middle;background:${PCOL[c.phase]};color:${PTXT(c.phase)}">${c.phase}</span> <b>${esc(PH[c.phase])}</b> <span class="muted">(${c.rule}${c.n > 1 ? ', ' + c.n + ' votes' : ''})</span>` : c.phase === -1 ? '<b>prefer not to rate</b>' : '<span class="muted">nobody has rated this yet</span>'}</div>
    ${c.spread > 0 ? (() => { const r = v.filter(x => x.phase > 0), lo = Math.min(...r.map(x => x.phase)), hi = Math.max(...r.map(x => x.phase)), nm = p => r.filter(x => x.phase === p).map(x => x.me ? 'you' : esc(x.person)).join(', ');
      return `<div class="small explain">Different views: <b>${nm(lo)}</b> (phase ${lo}) and <b>${nm(hi)}</b> (phase ${hi}) explain their evidence first, then everyone may change their rating.</div>`; })() : ''}
    ${!others && SHEET_URL ? '<div class="small muted">Answers of other members appear here when they save.</div>' : ''}
    ${(() => { const a = S.agreed?.[cur]; if (!a || !a.phase) return '';
      return `<div class="agreed-line">Agreed in plenary (Consulted rating): ${a.phase > 0 ? `<span class="dot sm" style="display:inline-grid;vertical-align:middle;background:${PCOL[a.phase]};color:${PTXT(a.phase)}">${a.phase}</span> <b>${esc(PH[a.phase])}</b>` : '<b>prefer not to rate</b>'}${a.evidence ? `<div class="small">${esc(a.evidence)}</div>` : ''}</div>`; })()}`;
}
function drawRate() {
  drawList();
  const list = IND.filter(i => !dimF || i.dim === dimF);
  const i = BYID[cur], r = R()[cur] || {}, p = r.phase > 0 ? r.phase : 0, k = list.indexOf(i);
  $('#ind-card').innerHTML = `
    <div class="crumb">${i.dim} ${esc(DEMA.dims[i.dim])} › ${i.sub} ${esc(DEMA.subs[i.sub])}</div>
    <h2><span class="code">${i.id}</span> ${esc(i.name)}</h2>
    ${typeof ASSESSMENT_SCOPE !== 'undefined' && ASSESSMENT_SCOPE ? `<div class="small muted">We assess: <b>${esc(ASSESSMENT_SCOPE)}</b></div>` : ''}
    <details class="defs"><summary>Description: ${i.sub} ${esc(DEMA.subs[i.sub])}</summary>
      <p>${esc(DEMA.defs[i.sub] || '').replace(/\n/g, '<br>')}</p>
      <p class="muted small"><b>${i.dim} ${esc(DEMA.dims[i.dim])}:</b> ${esc(DEMA.defs[i.dim] || '').replace(/\n/g, '<br>')}</p></details>
    <div class="slider-box">
      <div class="row-between"><label for="sl" class="sl-lab">Your rating</label><button class="q" data-help="rating" aria-label="How to rate">?</button></div>
      <input type="range" id="sl" min="0" max="5" step="1" value="${p}">
      <div class="ticks" aria-hidden="true">${PH.map((t, j) => `<span style="left:${j * 20}%">${j ? j : 'not rated'}</span>`).join('')}</div>
    </div>
    <div class="row-between"><span class="small muted">Or click the phase that fits best. Choose the highest phase that is <b>fully</b> true today.</span><button class="q" data-help="phases" aria-label="About the five phases">?</button></div>
    <div class="phases" role="radiogroup" aria-label="Phases">${i.phases.map((t, j) => `<button role="radio" data-p="${j + 1}"><span class="pn" style="--c:${PCOL[j + 1]}">${j + 1}</span><span><b>${PH[j + 1]}</b><span class="pt">${esc(t)}</span></span></button>`).join('')}</div>
    <label class="ev-lab" for="ev">Your evidence / justification <button class="q" data-help="evidence" aria-label="What counts as evidence">?</button></label>
    <textarea id="ev" placeholder="What exists, who holds it, how you know it works in practice.">${esc(r.evidence || '')}</textarea>
    <label class="check"><input type="checkbox" id="nr" ${r.phase === -1 ? 'checked' : ''}> I prefer not to rate this indicator</label>
    <div class="grp" id="grp"></div>
    <div class="navrow">
      <button id="prev" ${k > 0 ? '' : 'disabled'}>‹ Previous</button>
      <button id="skip">Next not rated</button>
      <button class="primary" id="next">${k < list.length - 1 ? 'Next indicator ›' : 'See the profile ›'}</button>
    </div>`;
  groupPanel();
  const sl = $('#sl');
  const show = v => {
    v = +v; sl.setAttribute('aria-valuetext', v ? `Phase ${v}, ${PH[v]}` : 'Not rated');
    sl.style.setProperty('--fill', (v * 20) + '%'); sl.style.setProperty('--c', PCOL[v]);
    $$('.phases button').forEach(b => { const on = +b.dataset.p === v; b.classList.toggle('sel', on); b.setAttribute('aria-checked', on); });
  };
  show(p);
  let typing;
  const put = () => {
    const nr = $('#nr').checked, v = +sl.value, ev = $('#ev').value;
    const old = R()[cur] || {};
    const nx = { phase: nr ? -1 : v, evidence: ev, t: now() };
    if (old.phase === nx.phase && (old.evidence || '') === ev) return;
    if (!nx.phase && !ev.trim()) { if (!R()[cur]) return; nx.phase = 0; }   // keep a cleared answer so the sheet learns it was withdrawn
    R()[cur] = nx; save(); drawList(); groupPanel();
  };
  sl.oninput = () => { if ($('#nr').checked) $('#nr').checked = false; show(sl.value); put(); };
  $('#ev').oninput = () => { clearTimeout(typing); typing = setTimeout(put, 300); };
  $('#ev').onblur = () => { clearTimeout(typing); put(); };
  $('#nr').onchange = () => { if ($('#nr').checked) { sl.value = 0; show(0); } put(); };
  $$('.phases button').forEach(b => b.onclick = () => { sl.value = b.dataset.p; $('#nr').checked = false; show(sl.value); put(); toast(`Phase ${b.dataset.p} saved`); });
  const go = id => { clearTimeout(typing); put(); cur = id; drawRate(); $('#ind-card').scrollIntoView({ block: 'start' }); };
  $('#prev').onclick = () => go(list[k - 1].id);
  $('#next').onclick = () => { if (k < list.length - 1) go(list[k + 1].id); else { put(); setView('profile'); } };
  $('#skip').onclick = () => {
    const nxt = [...list.slice(k + 1), ...list.slice(0, k)].find(x => !phaseOf(x.id));
    if (nxt) go(nxt.id); else { put(); toast('You have rated all indicators.'); }
  };
}

// ---------- profile charts ----------
// Phase colours are an ordinal one-hue ramp; blue/orange identify the two series being compared (group vs me, overall vs one group).
const avg = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
const SUBSHORT = { 'A.1': 'Roles', 'A.2': 'Capacity', 'B.1': 'Data supply', 'B.2': 'Infrastructure', 'B.3': 'Data demand', 'C.1': 'Governance & trust', 'C.2': 'Policies', 'C.3': 'Collaboration' };
const subAvg = ph => Object.keys(DEMA.subs).map(s => { const v = IND.filter(i => i.sub === s).map(i => ph(i.id)).filter(x => x > 0); return [s, avg(v), v.length]; });

// radar: series = [{name, color, dash, fill, ph(id)}]
function radarSVG(series) {
  const W = 420, H = 400, cx = W / 2, cy = H / 2 + 4, rad = 128, keys = Object.keys(DEMA.subs), n = keys.length;
  const pt = (k, v) => { const a = -Math.PI / 2 + 2 * Math.PI * k / n; return [cx + Math.cos(a) * rad * v / 5, cy + Math.sin(a) * rad * v / 5]; };
  let g = '';
  for (let l = 1; l <= 5; l++) g += `<polygon points="${keys.map((_, k) => pt(k, l).join(',')).join(' ')}" fill="${l % 2 ? '#F9FAFB' : 'none'}" stroke="#E5E7EB" stroke-width="1"/>`;
  keys.forEach((s, k) => {
    const [x, y] = pt(k, 5), [lx, ly] = pt(k, 6.0), anchor = Math.abs(lx - cx) < 8 ? 'middle' : lx < cx ? 'end' : 'start';
    g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#E5E7EB"/>
      <text x="${lx}" y="${ly - 7}" text-anchor="${anchor}" font-size="15" font-weight="700" fill="#1F2937">${s}</text>
      <text x="${lx}" y="${ly + 10}" text-anchor="${anchor}" font-size="14" fill="#4B5563">${SUBSHORT[s]}</text>`;
  });
  for (let l = 1; l <= 5; l++) { const [x, y] = pt(0, l); g += `<text x="${x + 5}" y="${y + 4}" font-size="12" fill="#6B7280">${l}</text>`; }
  for (const se of series) {
    const vals = subAvg(se.ph);
    if (!vals.some(v => v[1])) continue;
    g += `<polygon points="${vals.map(([, v], k) => pt(k, v).join(',')).join(' ')}" fill="${se.fill || 'none'}" stroke="${se.color}" stroke-width="2" stroke-linejoin="round" ${se.dash ? 'stroke-dasharray="5 4"' : ''}/>`;
    vals.forEach(([s, v, cnt], k) => { if (!v) return; const [x, y] = pt(k, v);
      g += `<circle cx="${x}" cy="${y}" r="${se.dash ? 4.5 : 5}" fill="${se.dash ? '#FFFFFF' : se.color}" stroke="${se.dash ? se.color : '#FFFFFF'}" stroke-width="2.5" data-tip="<b>${esc(se.name)}</b>\n${s} ${esc(DEMA.subs[s])}\nAverage phase ${v.toFixed(1)} (${cnt} indicator${cnt > 1 ? 's' : ''})"/>
        <circle cx="${x}" cy="${y}" r="11" fill="transparent" data-tip="<b>${esc(se.name)}</b>\n${s} ${esc(DEMA.subs[s])}\nAverage phase ${v.toFixed(1)} (${cnt} indicator${cnt > 1 ? 's' : ''})"/>`; });
  }
  const legend = `<div class="legend-row">${series.map(se => `<span><i class="${se.dash ? 'dash' : ''}" style="border-color:${se.color}"></i>${esc(se.name)}</span>`).join('')}</div>`;
  return `<p class="chart-title">Profile by subdimension</p><p class="chart-sub">Average phase per subdimension, for discussion only. The indicator phases count.</p>${legend}
    <svg class="radar-svg" viewBox="-58 0 ${W + 116} ${H}" role="img" aria-label="Radar chart of average phase per subdimension" style="width:100%;max-width:520px;display:block;margin:auto">${g}</svg>`;
}

// tiles: phase distribution per dimension for one series
function tilesHTML(ph, who) {
  return Object.keys(DEMA.dims).map(d => {
    const inds = IND.filter(i => i.dim === d), v = inds.map(i => ph(i.id)).filter(x => x > 0);
    const cnt = [1, 2, 3, 4, 5].map(p => v.filter(x => x === p).length);
    const weakest = inds.filter(i => ph(i.id) > 0).sort((a, b) => ph(a.id) - ph(b.id))[0];
    const mode = v.length ? consensus(v).phase : 0;
    return `<div class="tile"><div class="tl">Dimension ${d}</div><div class="tn">${esc(DEMA.dims[d])}</div>
      <div class="dist" role="img" aria-label="${cnt.map((c, k) => `${c} at phase ${k + 1}`).join(', ')}">${v.length ? cnt.map((c, k) => c ? `<span style="flex:${c};background:${PCOL[k + 1]}" data-tip="<b>${c} indicator${c > 1 ? 's' : ''}</b> at phase ${k + 1}\n${esc(PH[k + 1])}"></span>` : '').join('') : `<span style="flex:1;background:var(--sand)"></span>`}</div>
      <div class="tv">${v.length ? `${who}: most indicators at <b>phase ${mode}</b> · weakest <b>${weakest.id}</b> (phase ${ph(weakest.id)})` : 'Not rated yet'}<br><span class="muted">${v.length} of ${inds.length} rated</span></div></div>`;
  }).join('');
}

// strip chart: one row per indicator, columns = phases; a = filled blue dot, b = orange ring
function stripHTML(a, b) {
  let h = `<p class="chart-title">Every indicator</p><p class="chart-sub">Hover over a row for the indicator name and votes.</p>
    <div class="legend-row"><span><span class="lg-dot" style="background:var(--s-group)"></span>${esc(a.name)}</span><span><span class="lg-ring"></span>${esc(b.name)}</span></div>
    <div class="strip"><div class="shead"><span></span>${[1, 2, 3, 4, 5].map(p => `<span title="${esc(PH[p])}">${p}</span>`).join('')}</div>`;
  let d = '';
  for (const i of IND) {
    if (i.dim !== d) { d = i.dim; h += `<div class="sdim">${d} · ${esc(DEMA.dims[d])}</div>`; }
    const pa = a.ph(i.id), pb = b.ph(i.id);
    const tip = `<b>${i.id} ${esc(i.name)}</b>\n${esc(a.name)}: ${pa > 0 ? 'phase ' + pa : pa === -1 ? 'prefer not to rate' : 'not rated'}${a.extra ? a.extra(i.id) : ''}\n${esc(b.name)}: ${pb > 0 ? 'phase ' + pb : pb === -1 ? 'prefer not to rate' : 'not rated'}`;
    h += `<div class="srow" tabindex="0" data-tip="${tip}"><span class="sid">${i.id}</span>${[1, 2, 3, 4, 5].map(p =>
      `<span class="sc">${pa === p ? '<span class="mk g"></span>' : ''}${pb === p ? `<span class="mk m${pa === p ? ' both' : ''}"></span>` : ''}</span>`).join('')}
      ${pa <= 0 && pb <= 0 ? '<span class="np">not rated yet</span>' : ''}</div>`;
  }
  return h + '</div>';
}

function drawProfile() {
  const me = id => phaseOf(id), grp = id => groupPhase(id).phase;
  const rated = IND.filter(i => grp(i.id) > 0).length;
  $('#p-count').innerHTML = `<b>${esc(S.round)} rating</b> · group of ${members()} · group result for ${rated} of ${IND.length} indicators`;
  $('#tiles').innerHTML = tilesHTML(grp, 'Group');
  $('#radar').innerHTML = radarSVG([
    { name: 'Group result', color: '#2a78d6', fill: 'rgba(42,120,214,.12)', ph: grp },
    { name: 'My rating', color: '#eb6834', dash: true, ph: me }]);
  $('#bars').innerHTML = stripHTML(
    { name: 'Group result', ph: grp, extra: id => { const c = groupPhase(id); return c.n > 1 ? ` (${c.rule}, ${c.n} votes)` : ''; } },
    { name: 'My rating', ph: me });
}

// tooltip for every element with data-tip (charts)
(() => {
  const tip = $('#tip'); let on = null;
  const place = e => { const r = tip.getBoundingClientRect(); let x = e.clientX + 14, y = e.clientY + 14; if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14; if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14; tip.style.left = x + 'px'; tip.style.top = y + 'px'; };
  document.addEventListener('mouseover', e => { const t = e.target.closest('[data-tip]'); if (t === on) return; on = t; if (!t) { tip.classList.remove('on'); return; } tip.innerHTML = t.dataset.tip; tip.classList.add('on'); place(e); });
  document.addEventListener('mousemove', e => { if (on) place(e); });
  document.addEventListener('focusin', e => { const t = e.target.closest('[data-tip]'); if (!t) return; on = t; tip.innerHTML = t.dataset.tip; tip.classList.add('on'); const r = t.getBoundingClientRect(); place({ clientX: r.left + 80, clientY: r.bottom }); });
  document.addEventListener('focusout', () => { on = null; tip.classList.remove('on'); });
})();

// ---------- actions (mirrors the workbook's ACTION CUSTOMIZATION FORM) ----------
function suggestion(code) {   // same wording and logic as the Action Matrix column "Proposed action to move to the next phase"
  const it = ITEM[code]; if (!it) return '';
  const { phase, partial } = itemPhase(code);
  const all = `<details class="allsteps"><summary>Show all suggested actions for this indicator</summary>${it.actions.map((s, k) => s.length ? `<p><b>Phase ${k + 1} to phase ${k + 2}</b></p><ul>${s.map(([t, x]) => `<li><b>${esc(t)}</b>${x ? ': ' + esc(x) : ''}</li>`).join('')}</ul>` : '').join('')}</details>`;
  if (!phase) return `<div class="sugg"><b>Suggested action(s) — reference:</b> waiting for the agreed (Consulted) rating of this indicator. The facilitator enters it after the plenary discussion.${all}</div>`;
  const basis = `Agreed (Consulted) phase ${phase}${code === 'B.1.3' ? ' (lowest of the agreed data-quality results' + (partial ? ', not all six agreed yet' : '') + ')' : ''}, agreed in plenary. All groups plan from this value.`;
  if (phase >= 5) return `<div class="sugg"><b>Suggested action(s) — reference:</b> At highest phase — sustain &amp; explore further.<div class="small muted">${basis}</div>${all}</div>`;
  return `<details class="sugg" open><summary>Suggested action(s) — reference: phase ${phase} to phase ${phase + 1}</summary><div class="small muted">${basis}</div><ul>${it.actions[phase - 1].map(([t, x]) => `<li><b>${esc(t)}</b>${x ? ': ' + esc(x) : ''}</li>`).join('')}</ul>${all}</details>`;
}
function drawActions() {
  for (const a of S.actions) if (a.ind && a.ind !== itemCode(a.ind)) a.ind = itemCode(a.ind);   // B.1.3a..f -> B.1.3 a-f, as in the workbook
  const low = ITEMS.filter(x => itemPhase(x.code).phase > 0).sort((a, b) => itemPhase(a.code).phase - itemPhase(b.code).phase).slice(0, 6);
  $('#lowest').innerHTML = low.length ? '<span class="small muted">Lowest agreed (Consulted) ratings:</span>' + low.map(x => `<button class="chip" data-ind="${x.code}" title="${esc(x.label)}">+ ${x.code === 'B.1.3' ? 'B.1.3 a-f' : x.code} <span class="muted">(phase ${itemPhase(x.code).phase})</span></button>`).join('') : '<span class="small muted">The weakest indicators appear here once the plenary has agreed the Consulted ratings.</span>';
  $$('#lowest button').forEach(b => b.onclick = () => addAction(b.dataset.ind));
  const A = S.actions.filter(a => !a.deleted);
  $('#a-list').innerHTML = !A.length ? '<p class="empty">No actions yet. Click <b>+ Add action</b> or one of the lowest-rated indicators above.</p>' : A.map((a, n) => {
    const opts = ITEMS.map(x => { const g = itemPhase(x.code).phase; return `<option value="${x.code}" ${x.code === a.ind ? 'selected' : ''}>${esc(x.label)}${g > 0 ? ' (agreed phase ' + g + ')' : ' (not agreed yet)'}</option>`; }).join('');
    const sel = (f, list) => `<select data-f="${f}" id="${f}-${a.id}"><option value="">choose…</option>${list.map(o => `<option ${a[f] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
    const L = (f, t) => `<label for="${f}-${a.id}">${t}</label>`;
    const dim = a.ind ? { A: 'A. Actors & Roles', B: 'B. Data Value Chain', C: 'C. Data Ecosystem Governance' }[a.ind[0]] : '';
    return `<div class="act" data-id="${a.id}">
      <div class="act-n">Action ${n + 1}${dim ? ` <span class="muted small">· ${dim}</span>` : ''}</div>
      <div class="wide">${L('ind', 'Indicator')}<select data-f="ind" id="ind-${a.id}"><option value="">choose an indicator…</option>${opts}</select></div>
      ${a.ind ? suggestion(a.ind) : ''}
      <div class="wide">${L('action', 'Context-specific action (write ONE per row): who does what, by when')}<textarea data-f="action" id="action-${a.id}" rows="2" placeholder="for example: The national disaster management agency and agency Y sign a data-sharing agreement for flood observations within 6 months">${esc(a.action)}</textarea>
        <div class="hint">Replace “coordinating entity” in the suggestions with the real national body.</div></div>
      <div>${L('priority', 'Priority')}${sel('priority', ['High', 'Medium', 'Low'])}</div>
      <div>${L('lead', 'Lead partner')}<input data-f="lead" id="lead-${a.id}" value="${esc(a.lead)}"></div>
      <div class="half">${L('contributors', 'Contributors')}<input data-f="contributors" id="contributors-${a.id}" value="${esc(a.contributors)}"></div>
      <div class="half">${L('resource', 'Resource requirement (linked project / available funding)')}<input data-f="resource" id="resource-${a.id}" value="${esc(a.resource)}"></div>
      <div>${L('timeframe', 'Timeframe')}${sel('timeframe', Object.keys(QUARTERS))}${QUARTERS[a.timeframe] ? `<div class="hint">Action Plan: ${QUARTERS[a.timeframe]}</div>` : ''}</div>
      <div>${L('status', 'Status')}${sel('status', ['Not started', 'In progress', 'Done', 'On hold'])}</div>
      <div class="wide">${L('notes', 'Notes')}<input data-f="notes" id="notes-${a.id}" value="${esc(a.notes)}"></div>
      <div class="wide act-foot">${SHEET_URL && S.sent['A|' + a.id] !== a.t ? '<span class="small muted">● not sent yet</span>' : ''}<button data-del class="danger">Delete action</button></div></div>`;
  }).join('');
  $$('.act').forEach(el => {
    const a = S.actions.find(x => x.id === el.dataset.id); let typing;
    el.querySelectorAll('[data-f]').forEach(f => {
      const upd = () => { const v = f.value; if ((a[f.dataset.f] || '') === v) return; a[f.dataset.f] = v; a.t = now(); save(); };
      if (f.tagName === 'SELECT') f.onchange = () => { upd(); if (f.dataset.f === 'ind' || f.dataset.f === 'timeframe') drawActions(); };
      else { f.oninput = () => { clearTimeout(typing); typing = setTimeout(upd, 300); }; f.onblur = () => { clearTimeout(typing); upd(); }; }
    });
    el.querySelector('[data-del]').onclick = () => { if (confirm('Delete this action?')) { a.deleted = true; a.t = now(); save(); drawActions(); } };
  });
  const peerActs = (S.peerActions || []).filter(x => x.Deleted !== 'yes' && x.Action);
  $('#a-peers').innerHTML = peerActs.length ? `<h3>Actions written by others in your group</h3>` + peerActs.map(x => `<div class="peer-act"><span class="code">${esc(ITEM[itemCode(x.Indicator)]?.label.split('|')[0] || x.Indicator)}</span> ${esc(x.Action)} <span class="muted small">· ${esc(x.Person)}${x.Priority ? ' · ' + esc(x.Priority) : ''}${x.Timeframe ? ' · ' + esc(x.Timeframe) : ''}</span></div>`).join('') : '';
}
function addAction(ind = '') {
  const a = { id: uid(), ind: itemCode(ind), action: '', priority: '', timeframe: '', lead: '', contributors: '', resource: '', status: 'Not started', notes: '', t: now() };
  S.actions.push(a); save(); drawActions();
  const el = document.querySelector(`.act[data-id="${a.id}"]`); el?.scrollIntoView({ block: 'center' }); el?.querySelector(ind ? 'textarea' : 'select')?.focus();
}
$('#a-add').onclick = () => addAction();

// ---------- rows (shared format for Excel, the sheet and the workbook script) ----------
const RCOLS = ['Group', 'Person', 'Round', 'Indicator', 'Name', 'Phase', 'Phase label', 'Evidence', 'Updated'];
const ACOLS = ['Group', 'Person', 'ActionId', 'Indicator', 'Action', 'Priority', 'Lead partner', 'Contributors', 'Resources', 'Timeframe', 'Status', 'Notes', 'Updated', 'Deleted'];
const GCOLS = ['Group', 'Round', 'Indicator', 'Name', 'Group phase', 'Phase label', 'Rule', 'Votes', 'Number of votes', 'Spread', 'Evidence'];
const OCOLS = ['Round', 'Indicator', 'Name', 'Overall phase', 'Phase label', 'Rule', 'Group phases', 'Number of groups', 'Spread'];
const label = p => p > 0 ? PH[p] : p === -1 ? 'Prefer not to rate' : 'Not yet rated';
const rRow = (s, round, id, x) => [s.group, s.person, round, id, BYID[id]?.name || '', phaseTxt(x.phase), label(x.phase), x.evidence || '', x.t];
const aRow = (s, x) => [s.group, s.person, x.id, x.ind, x.action, x.priority, x.lead, x.contributors, x.resource, x.timeframe, x.status, x.notes, x.t, x.deleted ? 'yes' : ''];
function rowsOf(s, only) {
  const r = [], a = [];
  for (const round of ROUNDS) for (const i of IND) { const x = s.ratings[round]?.[i.id]; if (x && (!only || only.has(`R|${round}|${i.id}`))) r.push(rRow(s, round, i.id, x)); }
  for (const x of s.actions) if (!only || only.has('A|' + x.id)) a.push(aRow(s, x));
  return { r, a };
}
const AGCOLS = ['Indicator', 'Name', 'Agreed phase (Consulted)', 'Phase label', 'Justification', 'Initial overall phase', 'Initial group results', 'Updated'];
// raw rows (objects) -> group results and overall results of the Initial round. Latest row per group+person+round+indicator counts.
// The agreed (Consulted) rows of the facilitator are kept apart: they are not a group.
function summarise(raw) {
  const latest = {};
  for (const x of raw) { const k = [x.Group, x.Person, x.Round, x.Indicator].map(v => norm(v).toLowerCase()).join('|'); if (!latest[k] || (x.Updated || '') > (latest[k].Updated || '')) latest[k] = x; }
  const rows = Object.values(latest).filter(x => !isAgreed(x) && x.Round === 'Initial'), groups = {}, G = [], O = [];
  for (const x of rows) { const g = norm(x.Group); const gk = g.toLowerCase(); (groups[gk] = groups[gk] || { name: g, rows: [] }).rows.push(x); }
  const gnames = Object.values(groups).map(x => x.name).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  for (const round of ['Initial']) for (const i of IND) {
    const gres = [];
    for (const gn of gnames) {
      const v = groups[gn.toLowerCase()].rows.filter(x => x.Round === round && x.Indicator === i.id);
      if (!v.length) continue;
      const c = consensus(v.map(x => parsePhase(x.Phase)));
      gres.push([gn, c.phase]);
      G.push([gn, round, i.id, i.name, phaseTxt(c.phase), label(c.phase), c.rule, v.map(x => `${norm(x.Person)}: ${x.Phase || '–'}`).join('; '), c.n, c.n > 1 ? c.spread : '',
        v.filter(x => norm(x.Evidence)).map(x => `${norm(x.Person)} (${x.Phase || '–'}): ${norm(x.Evidence)}`).join('\n')]);
    }
    if (!gres.length) continue;
    const c = consensus(gres.map(x => x[1]));
    O.push([round, i.id, i.name, phaseTxt(c.phase), label(c.phase), c.rule, gres.map(([g, p]) => `${g}: ${phaseTxt(p) || '–'}`).join('; '), c.n, c.n > 1 ? c.spread : '']);
  }
  return { G, O, groups: gnames, latest: rows };
}
function xlsxBook(name, sheets) {   // sheets: [[title, cols, rows, widths]]
  if (!window.XLSX) {
    const [, cols, rows] = sheets.find(s => s[0] === 'Raw responses') || sheets[0];
    const csv = [cols, ...rows].map(l => l.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\r\n');
    toast('No internet for the Excel library: saving a CSV file of the answers instead.');
    return dl(name.replace('.xlsx', '.csv'), new Blob(['﻿' + csv], { type: 'text/csv' }));
  }
  const wb = XLSX.utils.book_new();
  for (const [t, cols, rows, w] of sheets) { const ws = XLSX.utils.aoa_to_sheet([cols, ...rows]); if (w) ws['!cols'] = w.map(x => ({ wch: x })); ws['!autofilter'] = { ref: ws['!ref'] }; XLSX.utils.book_append_sheet(wb, ws, t); }
  XLSX.writeFile(wb, name);
}
const W = { R: [14, 14, 10, 9, 40, 8, 20, 70, 22], A: [14, 14, 10, 9, 60, 9, 18, 18, 18, 14, 12, 30, 22, 7], G: [14, 10, 9, 40, 8, 20, 18, 40, 8, 7, 80], O: [10, 9, 40, 8, 20, 18, 50, 8, 7], AG: [9, 40, 10, 22, 70, 10, 50, 22] };
function dl(name, blob) { const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); }
const safe = s => s.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') || 'x';
const stamp = () => new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
$('#b-xlsx').onclick = () => { const { r, a } = rowsOf(S); xlsxBook(`DEMA_${CC.toUpperCase()}_${safe(S.group)}_${safe(S.person)}_${stamp()}.xlsx`, [['Raw responses', RCOLS, r, W.R], ['Actions', ACOLS, a.filter(x => !x[13]), W.A]]); };
$('#b-json').onclick = () => { const { peers, peerActions, ...mine } = S; dl(`DEMA_${CC.toUpperCase()}_${safe(S.group)}_${safe(S.person)}_backup_${stamp()}.json`, new Blob([JSON.stringify(mine, null, 1)], { type: 'application/json' })); toast('Backup file downloaded'); };
$('#b-load').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(t => {
    const x = JSON.parse(t); if (!x.group || !x.ratings) throw 0;
    if (!(same(x.group, S.group) && same(x.person || '', S.person)) && !confirm(`This backup belongs to ${x.person || '?'} (${x.group}). Load its answers as yours, ${S.person}?`)) return;
    merge(x, false); save(); setView(view); toast('Backup loaded');
  }).catch(() => toast('This is not a DEMA backup file.', true));
  e.target.value = '';
};

// ---------- sync ----------
// merge(o, fromServer): newest answer per indicator and per action wins. Items that came from the server are marked as sent.
function merge(o, fromServer) {
  for (const round of ROUNDS) for (const [id, x] of Object.entries(o.ratings?.[round] || {})) {
    const m = S.ratings[round] || (S.ratings[round] = {}), k = `R|${round}|${id}`;
    if (!m[id] || (x.t || '') > (m[id].t || '')) m[id] = x;
    if (fromServer && m[id].t === x.t) S.sent[k] = x.t;
  }
  for (const x of o.actions || []) {
    let m = S.actions.find(y => y.id === x.id);
    if (!m) S.actions.push(m = x); else if ((x.t || '') > (m.t || '')) Object.assign(m, x);
    if (fromServer && m.t === x.t) S.sent['A|' + x.id] = x.t;
  }
}
function mineFromRows(rr, aa) {
  const o = { ratings: { Initial: {}, Consulted: {} }, actions: [] };
  for (const x of rr) if (same(x.Group, S.group) && same(x.Person, S.person)) (o.ratings[x.Round] || (o.ratings[x.Round] = {}))[x.Indicator] = { phase: parsePhase(x.Phase), evidence: x.Evidence || '', t: x.Updated };
  for (const x of aa) if (same(x.Group, S.group) && same(x.Person, S.person)) o.actions.push({ id: x.ActionId, ind: x.Indicator, action: x.Action, priority: x.Priority, lead: x['Lead partner'], contributors: x.Contributors, resource: x.Resources, timeframe: x.Timeframe, status: x.Status, notes: x.Notes, t: x.Updated, deleted: x.Deleted === 'yes' });
  return o;
}
async function fetchAll(group) {
  const res = await fetch(SHEET_URL + '?' + keyQS() + (group ? '&group=' + encodeURIComponent(group) : ''), { cache: 'no-store' });
  const j = await res.json();
  if (j.ok === false) throw new Error(j.error || 'refused');
  return { ratings: j.ratings || [], actions: j.actions || [] };
}
let busy = false, retryT = null;
async function push() {
  if (!SHEET_URL || !S || busy) return;
  const keys = pendingKeys(); if (!keys.length) { net.fails = 0; status(); return; }
  if (!navigator.onLine) { status(); return; }
  busy = true; net.state = 'sending'; status();
  const snap = Object.fromEntries(keys.map(k => [k, k[0] === 'R' ? S.ratings[k.split('|')[1]][k.split('|')[2]].t : S.actions.find(a => 'A|' + a.id === k).t]));
  const { r, a } = rowsOf(S, new Set(keys));
  const body = withKeys({ group: S.group, person: S.person, ratings: r, actions: a });
  let ok = false;
  try {
    const res = await fetch(SHEET_URL, { method: 'POST', body });   // text/plain: no preflight
    const j = await res.json(); ok = !!j.ok;
    if (!ok) net.err = j.error || 'not accepted';
    if (!ok && /code/i.test(net.err)) toast('The sheet does not accept the workshop code. Click Leave, then join again with the right code.', true);
  } catch (e) {
    // Response not readable (CORS) or network error: send blind, then check what the sheet holds.
    try { await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body }); await pull(true); ok = null; } catch (e2) { net.err = 'no connection'; }
  }
  if (ok) for (const [k, t] of Object.entries(snap)) S.sent[k] = t;
  busy = false; net.state = 'idle';
  if (ok !== false) net.last = Date.now();
  net.fails = pendingKeys().length ? net.fails + 1 : 0;
  store.set(key(S.group, S.person), S); status(); if (view === 'rate') drawList();
  if (net.fails) { clearTimeout(retryT); retryT = setTimeout(push, Math.min(60000, 4000 * 2 ** Math.min(net.fails, 4))); }
}
let kickT = null;
function kick() { if (!SHEET_URL) return; clearTimeout(kickT); kickT = setTimeout(push, 1200); }
async function pull(quiet) {   // my own answers (restore on a new laptop, confirm what the sheet holds) + the other members' answers
  if (!SHEET_URL || !S || !navigator.onLine) return;
  try {
    const d = await fetchAll(S.group);
    const before = JSON.stringify([S.ratings, S.actions, S.peers, S.agreed]);
    merge(mineFromRows(d.ratings, d.actions), true);
    S.peers = d.ratings.filter(x => same(x.Group, S.group) && !same(x.Person, S.person));
    let ag = d.ratings.filter(isAgreed);
    if (!ag.length) ag = (await fetchAll(AGREED)).ratings.filter(isAgreed);   // for sheet scripts that do not add the agreed rows to a group's answers
    S.agreed = Object.fromEntries(ag.map(x => [x.Indicator, { phase: parsePhase(x.Phase), evidence: x.Evidence || '' }]));
    S.peerActions = d.actions.filter(x => same(x.Group, S.group) && !same(x.Person, S.person));
    store.set(key(S.group, S.person), S);
    if (!quiet && before !== JSON.stringify([S.ratings, S.actions, S.peers, S.agreed]) && !document.activeElement.matches('textarea,input,select')) {
      if (view === 'rate') { drawList(); groupPanel(); } else if (view !== 'all') setView(view);
    }
    status();
  } catch (e) {}
}
setInterval(() => { if (!document.hidden && S) { pull(); if (pendingKeys().length) push(); } }, 30000);
addEventListener('online', () => { status(); push(); });
addEventListener('offline', status);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { pull(); push(); } });
addEventListener('pagehide', () => {   // last chance: hand unsent answers to the browser to deliver
  if (!SHEET_URL || !S) return;
  const keys = pendingKeys(); if (!keys.length || !navigator.sendBeacon) return;
  const { r, a } = rowsOf(S, new Set(keys));
  navigator.sendBeacon(SHEET_URL, new Blob([withKeys({ group: S.group, person: S.person, ratings: r, actions: a })], { type: 'text/plain' }));
});
addEventListener('beforeunload', e => { if (SHEET_URL && S && pendingKeys().length) { e.preventDefault(); e.returnValue = ''; } });

// ---------- facilitator ----------
// The facilitator sees every group's Initial result and the overall Initial result, leads the plenary discussion,
// and records the AGREED value per indicator. That agreed value is the DEMA Consulted rating (workbook columns G/I).
// Agreed values are saved on this laptop at once and sent to the sheet with the same retry logic as participants' answers.
let ALL = null, SUM = null;
let F = store.get(STORE + ':plenary', null) || { agreed: {}, sent: {} };
F.agreed = F.agreed || {}; F.sent = F.sent || {};
const agPh = id => F.agreed[id]?.phase || 0;
const pendingF = () => Object.keys(F.agreed).filter(id => F.sent[id] !== F.agreed[id].t);
const fRows = ids => ids.map(id => { const x = F.agreed[id]; return [AGREED, AGREED_BY, 'Consulted', id, BYID[id]?.name || '', phaseTxt(x.phase), label(x.phase), x.evidence || '', x.t]; });
const agRows = () => IND.filter(i => F.agreed[i.id]).map(i => { const x = F.agreed[i.id], o = SUM?.O.find(y => y[1] === i.id);
  return [i.id, i.name, phaseTxt(x.phase), label(x.phase), x.evidence || '', o ? o[3] : '', o ? o[6] : '', x.t]; });
function saveF() { store.set(STORE + ':plenary', F); fStatus(); kickF(); }
function mergeF(rows) {   // newest agreed value per indicator wins (several facilitator laptops are fine)
  for (const x of rows) {
    if (!isAgreed(x) || x.Round !== 'Consulted') continue;
    const m = F.agreed[x.Indicator];
    if (!m || (x.Updated || '') > (m.t || '')) F.agreed[x.Indicator] = { phase: parsePhase(x.Phase), evidence: x.Evidence || '', t: x.Updated };
    if (F.agreed[x.Indicator].t === x.Updated) F.sent[x.Indicator] = x.Updated;
  }
  store.set(STORE + ':plenary', F);
}
let fBusy = false, fFails = 0, fRetry = null, fKick = null;
function kickF() { if (!SHEET_URL) return; clearTimeout(fKick); fKick = setTimeout(pushF, 1000); }
function fStatus(sending) {
  const el = $('#f-sync'); if (!el) return;
  $$('#f-table td.agc').forEach(td => { const id = td.querySelector('select').dataset.ag; td.classList.toggle('unsentc', !!SHEET_URL && !!F.agreed[id] && F.sent[id] !== F.agreed[id].t); });
  const n = pendingF().length, k = Object.values(F.agreed).filter(x => x.phase).length;
  el.className = 'small ' + (n ? 'warn' : 'muted');
  el.textContent = !SHEET_URL ? `${k} of ${IND.length} agreed. No sheet: use Download all.`
    : n ? `${k} of ${IND.length} agreed · ${n} waiting to be sent${sending ? ', sending…' : !navigator.onLine ? ' (offline, kept on this laptop)' : fFails ? ', retrying' : ''}`
    : `${k} of ${IND.length} agreed · ✓ all saved and sent`;
}
async function pushF() {
  if (!SHEET_URL || fBusy) return;
  const ids = pendingF(); if (!ids.length) { fFails = 0; fStatus(); return; }
  if (!navigator.onLine) { fStatus(); return; }
  fBusy = true; fStatus(true);
  const snap = Object.fromEntries(ids.map(id => [id, F.agreed[id].t]));
  const body = withKeys({ group: AGREED, person: AGREED_BY, ratings: fRows(ids), actions: [] });
  let ok = false;
  try { const j = await (await fetch(SHEET_URL, { method: 'POST', body })).json(); ok = !!j.ok; }
  catch (e) { try { await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body }); mergeF((await fetchAll(AGREED)).ratings); } catch (e2) {} }
  if (ok) for (const [id, t] of Object.entries(snap)) if (F.agreed[id]?.t === t) F.sent[id] = t;
  fBusy = false; store.set(STORE + ':plenary', F);
  fFails = pendingF().length ? fFails + 1 : 0; fStatus();
  if (fFails) { clearTimeout(fRetry); fRetry = setTimeout(pushF, Math.min(60000, 4000 * 2 ** Math.min(fFails, 4))); }
}
function setAgreed(id, phase, evidence) {
  const old = F.agreed[id] || { phase: 0, evidence: '' };
  if (old.phase === phase && (old.evidence || '') === evidence) return;
  F.agreed[id] = { phase, evidence, t: now() }; saveF();
}

async function loadAll() {
  fStatus();
  if (!SHEET_URL) { $('#f-status').innerHTML = 'Live collection is off (no sheet address in config.js). Ask each group to download its Excel file (button at the bottom of the page).'; $('#f-groups').innerHTML = ''; ALL = { ratings: [], actions: [] }; SUM = summarise([]); drawAll(); return; }
  if (document.activeElement?.closest('#f-table')) return;   // do not redraw while the facilitator is typing
  $('#f-status').textContent = 'Loading…';
  try { ALL = await fetchAll(); } catch (e) { $('#f-status').textContent = 'Could not load the sheet. Check the internet, the address in config.js, and that the script is deployed for “Anyone”.'; if (SUM) drawAll(); return; }
  mergeF(ALL.ratings);
  SUM = summarise(ALL.ratings); drawAll(); pushF();
}
function drawCharts() {
  const { G, O, groups } = SUM;
  const ovPh = id => { const o = O.find(x => x[1] === id); return o ? parsePhase(o[3]) : 0; };
  const anyAg = IND.some(i => agPh(i.id) > 0);
  const opts = ['Agreed (Consulted)', ...groups];
  const cmp = opts.includes($('#f-cmp')?.value) ? $('#f-cmp').value : opts[0];
  const cPh = cmp === opts[0] ? agPh : id => { const x = G.find(y => y[0] === cmp && y[2] === id); return x ? parsePhase(x[4]) : 0; };
  $('#f-tiles').innerHTML = anyAg ? tilesHTML(agPh, 'Agreed') : tilesHTML(ovPh, 'Initial overall');
  $('#f-radar').innerHTML = radarSVG([{ name: 'Initial overall', color: '#2a78d6', fill: 'rgba(42,120,214,.12)', ph: ovPh }, { name: cmp, color: '#eb6834', dash: true, ph: cPh }])
    + `<label for="f-cmp">Compare the Initial overall result with</label><select id="f-cmp" style="max-width:260px">${opts.map(g => `<option ${g === cmp ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>`;
  $('#f-dist').innerHTML = stripHTML({ name: 'Initial overall', ph: ovPh, extra: id => { const o = O.find(x => x[1] === id); return o ? ` (${o[5]}; ${o[6]})` : ''; } }, { name: cmp, ph: cPh });
  $('#f-cmp').onchange = drawCharts;
}
function drawAll() {
  const { G, O, groups, latest } = SUM;
  const people = g => [...new Set(latest.filter(x => same(x.Group, g)).map(x => norm(x.Person).toLowerCase()))].length;
  const last = g => [...ALL.ratings, ...ALL.actions].filter(x => same(x.Group, g)).map(x => x.Updated).sort().pop();
  if (SHEET_URL) $('#f-status').textContent = `Initial rating: ${groups.length} groups · ${new Set(latest.map(x => (x.Group + '|' + x.Person).toLowerCase())).size} people · ${latest.length} answers · ${ALL.actions.filter(x => x.Deleted !== 'yes' && x.Action && !isAgreed(x)).length} actions · loaded ${hhmm(Date.now())}`;
  $('#f-groups').innerHTML = groups.map(g => { const l = last(g), age = l ? (Date.now() - new Date(l)) / 60000 : 1e9;
    return `<span class="chip ${age < 15 ? 'fresh' : age < 60 ? 'stale' : 'old'}" title="Last answer received ${l ? hhmm(l) : 'never'}">${esc(g)} · ${people(g)} people · ${l ? hhmm(l) : '–'}</span>`; }).join('');
  drawCharts();
  const cell = (p, tip, cls) => { const n = parsePhase(p); return `<td class="n${cls ? ' ' + cls : ''}" title="${esc(tip)}" style="color:${n > 0 ? PTXT(n) : 'inherit'};background:${n > 0 ? PCOL[n] : 'transparent'}">${n === -1 ? '–' : esc(p)}</td>`; };
  const agSel = id => { const p = agPh(id), c = p > 0 ? `background:${PCOL[p]};color:${PTXT(p)}` : '';
    return `<select data-ag="${id}" aria-label="Agreed phase for ${id}" style="${c}"><option value="0">–</option>${[1, 2, 3, 4, 5].map(k => `<option value="${k}" ${p === k ? 'selected' : ''}>${k}</option>`).join('')}<option value="-1" ${p === -1 ? 'selected' : ''}>prefer not</option></select>`; };
  let h = `<table class="ftab"><thead><tr><th>Indicator</th>${groups.map(g => `<th>${esc(g)}</th>`).join('')}<th class="ov">Initial overall</th><th>Spread</th><th class="agh">Agreed<br><span class="small">(Consulted)</span></th><th class="agh">Justification agreed in plenary</th></tr></thead><tbody>`;
  let dim = '';
  for (const i of IND) {
    if (i.dim !== dim) { dim = i.dim; h += `<tr class="dimrow"><td colspan="${groups.length + 5}">${dim} · ${esc(DEMA.dims[dim])}</td></tr>`; }
    const o = O.find(x => x[1] === i.id);
    h += `<tr><td><span class="code">${i.id}</span> ${esc(i.name)}</td>`;
    for (const g of groups) { const x = G.find(y => y[0] === g && y[2] === i.id); h += x ? cell(x[4], `${x[7]}\n→ ${x[6]}\n\n${x[10]}`) : '<td></td>'; }
    h += o ? cell(o[3], `${o[6]}\n→ ${o[5]}`, 'ov') : '<td></td>';
    const sp = o && o[8] !== '' ? o[8] : '';
    h += `<td class="n" ${sp >= 2 ? 'style="color:#C2410C" title="Groups disagree: discuss in plenary"' : ''}>${sp}</td>`;
    h += `<td class="agc${F.agreed[i.id] && F.sent[i.id] !== F.agreed[i.id].t && SHEET_URL ? ' unsentc' : ''}">${agSel(i.id)}</td><td class="agj"><textarea data-agev="${i.id}" rows="1" placeholder="Why the group agreed on this phase">${esc(F.agreed[i.id]?.evidence || '')}</textarea></td></tr>`;
  }
  $('#f-table').innerHTML = h + `</tbody></table><p class="small muted">Group cells: most frequent Initial phase among the group's members (tie: lowest). Initial overall: most frequent group result (tie: lowest). Hover over a cell for the votes and evidence. <b>Agreed</b> is the value the plenary agrees on; it becomes the DEMA <b>Consulted</b> rating.</p>`;
  $$('#f-table select[data-ag]').forEach(s => s.onchange = () => {
    const id = s.dataset.ag, p = +s.value; setAgreed(id, p, F.agreed[id]?.evidence || '');
    s.style.background = p > 0 ? PCOL[p] : ''; s.style.color = p > 0 ? PTXT(p) : ''; drawCharts();
  });
  $$('#f-table textarea[data-agev]').forEach(t => { let typing;
    const upd = () => { const id = t.dataset.agev; setAgreed(id, agPh(id), t.value); };
    t.oninput = () => { clearTimeout(typing); typing = setTimeout(upd, 400); }; t.onblur = () => { clearTimeout(typing); upd(); };
  });
  fStatus();
}
$('#f-refresh').onclick = loadAll;
$('#f-fill').onclick = () => {
  if (!SUM) return toast('Nothing loaded yet.', true);
  const todo = IND.filter(i => !agPh(i.id) && SUM.O.find(x => x[1] === i.id && parsePhase(x[3])));
  if (!todo.length) return toast('No empty agreed cells with an Initial overall result.');
  if (!confirm(`Copy the Initial overall result into ${todo.length} empty Agreed cell${todo.length > 1 ? 's' : ''}?\n\nUse this only for indicators the plenary accepts without change. You can still change any value afterwards.`)) return;
  for (const i of todo) { const o = SUM.O.find(x => x[1] === i.id); setAgreed(i.id, parsePhase(o[3]), F.agreed[i.id]?.evidence || `Initial overall result accepted in plenary (${o[5]}; ${o[6]}).`); }
  drawAll();
};
$('#f-xlsx').onclick = () => {
  if (!SUM) return toast('Nothing loaded yet.', true);
  xlsxBook(`DEMA_${CC.toUpperCase()}_all_${stamp()}.xlsx`, [
    ['Agreed (Consulted)', AGCOLS, agRows(), W.AG],
    ['Overall', OCOLS, SUM.O, W.O], ['Group results', GCOLS, SUM.G, W.G],
    ['Raw responses', RCOLS, [...ALL.ratings.filter(x => !isAgreed(x)).map(x => RCOLS.map(c => x[c] ?? '')), ...fRows(Object.keys(F.agreed))], W.R],
    ['Actions', ACOLS, ALL.actions.filter(x => x.Deleted !== 'yes').map(x => ACOLS.map(c => x[c] ?? '')), W.A]]);
};
setInterval(() => { if (document.hidden) return; if (pendingF().length) pushF(); if (view === 'all') loadAll(); }, 60000);
addEventListener('online', pushF);
addEventListener('pagehide', () => { const ids = pendingF(); if (SHEET_URL && ids.length && navigator.sendBeacon) navigator.sendBeacon(SHEET_URL, new Blob([withKeys({ group: AGREED, person: AGREED_BY, ratings: fRows(ids), actions: [] })], { type: 'text/plain' })); });
addEventListener('beforeunload', e => { if (SHEET_URL && pendingF().length) { e.preventDefault(); e.returnValue = ''; } });
if (pendingF().length) pushF();

// ---------- start: continue where this laptop stopped ----------
const last = store.get(STORE + ':last', null);
if (last?.group && last.person && store.get(key(last.group, last.person), null)) {
  S = store.get(key(last.group, last.person)); S.sent = S.sent || {}; S.peers = S.peers || []; S.round = 'Initial';
  setView('rate'); pull(); push();
  toast(`Welcome back, ${S.person}. Your answers are still here.`);
} else showJoin();

// offline copy of the page (works on https and localhost)
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
