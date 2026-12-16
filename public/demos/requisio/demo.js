/*
 * Requisio — interactive demo (runs fully in the browser)
 * Port of the PHP + MySQL app built for DSI 111 (lib/process.php, lib/bpmn.php, pages/*.php).
 * Same BPM rules and screens; data lives in this browser's localStorage instead of MySQL.
 */
'use strict';

/* =====================================================================
   Helpers
   ===================================================================== */
const KEY = 'requisio-demo-v1';
const $app = document.getElementById('app');
const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
let clock = null;                                   // ใช้ตอนสร้างข้อมูลย้อนหลัง
const nowDate = () => (clock ? new Date(clock) : new Date());
const stamp = (d = nowDate()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
const toDate = (s) => new Date(s.replace(' ', 'T'));
const today = () => stamp().slice(0, 10);
const reqCode = (id) => 'REQ-' + String(id).padStart(4, '0');
const restockCode = (id) => 'RST-' + String(id).padStart(4, '0');
const TH_M = ['', 'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const thaiDate = (s, withTime = true) => {
  if (!s) return '–';
  const d = toDate(s);
  const t = `${d.getDate()} ${TH_M[d.getMonth() + 1]} ${String(d.getFullYear() + 543).slice(-2)}`;
  return withTime ? `${t} · ${pad(d.getHours())}:${pad(d.getMinutes())}` : t;
};
const timeAgo = (s) => {
  const d = (Date.now() - toDate(s).getTime()) / 1000;
  if (d < 60) return 'เมื่อสักครู่';
  if (d < 3600) return Math.floor(d / 60) + ' นาทีที่แล้ว';
  if (d < 86400) return Math.floor(d / 3600) + ' ชั่วโมงที่แล้ว';
  if (d < 604800) return Math.floor(d / 86400) + ' วันที่แล้ว';
  return thaiDate(s, false);
};
const ROLE = { employee: 'พนักงาน', manager: 'ผู้จัดการ', officer: 'เจ้าหน้าที่คลัง' };
const STATUS = { pending: 'รออนุมัติ', approved: 'อนุมัติแล้ว', rejected: 'ไม่อนุมัติ', out_of_stock: 'สต็อกไม่พอ' };
const EVENT = {
  submitted: 'ส่งคำขอเบิก', stock_ok: 'ระบบเช็กสต็อก: ของพอ ส่งต่อผู้จัดการ', stock_insufficient: 'ระบบเช็กสต็อก: ของไม่พอ ปฏิเสธอัตโนมัติ',
  approved: 'ผู้จัดการอนุมัติ', rejected: 'ผู้จัดการไม่อนุมัติ', recheck_insufficient: 'ระบบเช็กซ้ำตอนอนุมัติ: ของไม่พอแล้ว',
  stock_deducted: 'ระบบตัดสต็อก', notified: 'ระบบส่งแจ้งเตือน',
};
const badge = (st) => `<span class="badge badge-${st}">${e(STATUS[st])}</span>`;

const ICONS = {
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  stamp: '<path d="M9 3h6l-1 7h-4L9 3Z"/><path d="M5 14h14v4H5zM7 21h10"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  refill: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2Z"/><path d="M10 21h4"/>',
  switch: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  alert: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  flow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/>',
};
const icon = (n, s = 18) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const brandMark = () => `<span class="brand-mark">${icon('box', 18)}</span>`;

/* =====================================================================
   Data store (แทน MySQL)
   ===================================================================== */
let db;
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
const nextId = (t) => (db.seq[t] = (db.seq[t] || 0) + 1);
const user = (id) => db.users.find((u) => u.id === id);
const item = (id) => db.items.find((i) => i.id === id);
const req = (id) => db.reqs.find((r) => r.id === id);
const linesOf = (rid) => db.reqItems.filter((l) => l.requisition_id === rid).map((l) => ({ ...l, ...pick(item(l.item_id)), stock_now: item(l.item_id).quantity }));
const pick = (it) => ({ name: it.name, unit: it.unit });
const summary = (lines) => lines.map((l) => `${l.name} ×${l.quantity}`).join(', ');
const me = () => (db.session ? user(db.session) : null);

function freshDb() {
  db = {
    seq: {}, users: [], items: [], reqs: [], reqItems: [], events: [], restocks: [], restockItems: [], notes: [], session: null,
  };
  // บัญชีตัวอย่าง (ชื่อสมมติ)
  for (const [username, name, role, mgr] of [
    ['manager1', 'นภา ศรีสุข', 'manager', null], ['employee1', 'ธนา วงศ์ใหญ่', 'employee', 1],
    ['employee2', 'พิมพ์ชนก แก้วมณี', 'employee', 1], ['officer1', 'วีระ คลังทอง', 'officer', null],
  ]) db.users.push({ id: nextId('users'), username, name, role, manager_id: mgr });
  // สต็อกเริ่มต้น (ตาม seed.sql)
  for (const [sku, name, unit, quantity, low] of [
    ['PAP-A4', 'กระดาษ A4 80 แกรม', 'รีม', 50, 10], ['PEN-BLU', 'ปากกาลูกลื่น สีน้ำเงิน', 'ด้าม', 120, 20],
    ['FLD-A4', 'แฟ้มเอกสาร A4', 'เล่ม', 30, 5], ['STP-NO10', 'ลวดเย็บกระดาษ เบอร์ 10', 'กล่อง', 40, 8],
    ['PST-3X3', 'กระดาษโน้ต Post-it 3x3', 'แพ็ก', 25, 5], ['INK-BLK', 'หมึกพิมพ์ สีดำ', 'กล่อง', 2, 3],
    ['MRK-WB', 'ปากกาไวท์บอร์ด', 'ด้าม', 15, 5], ['TAP-CLR', 'เทปใส 1 นิ้ว', 'ม้วน', 4, 5],
  ]) db.items.push({ id: nextId('items'), sku, name, unit, quantity, low_threshold: low, updated_at: stamp() });

  // ประวัติ 7 วันย้อนหลัง ให้ dashboard มีข้อมูลตั้งแต่เปิดครั้งแรก
  const at = (days, h, m = 0) => { const d = new Date(); d.setDate(d.getDate() - days); d.setHours(h, m, 0, 0); clock = d.getTime(); };
  const sku = (s) => db.items.find((i) => i.sku === s).id;
  const E1 = user(2), E2 = user(3), M = user(1), O = user(4);
  try {
    at(6, 9, 12); let r = submitRequisition(E1, { [sku('PAP-A4')]: 5 }, 'พิมพ์เอกสารประชุมไตรมาส');
    at(6, 10, 40); approveRequisition(M, r.id, 'อนุมัติ');
    at(5, 11, 5); r = submitRequisition(E2, { [sku('PEN-BLU')]: 20, [sku('FLD-A4')]: 3 }, 'อุปกรณ์สำหรับพนักงานใหม่');
    at(5, 14, 20); approveRequisition(M, r.id, '');
    at(4, 9, 30); submitRequisition(E1, { [sku('INK-BLK')]: 4 }, 'เครื่องพิมพ์ชั้น 3 หมึกหมด');
    at(3, 13, 15); r = submitRequisition(E2, { [sku('STP-NO10')]: 2 }, '');
    at(3, 16, 0); rejectRequisition(M, r.id, 'ยืมจากแผนกบัญชีได้ก่อน');
    at(2, 10, 0); restock(O, { [sku('PEN-BLU')]: 30, [sku('PAP-A4')]: 10 }, 'INV-2026-114');
    at(1, 15, 25); submitRequisition(E2, { [sku('MRK-WB')]: 3, [sku('PST-3X3')]: 2 }, 'ใช้ในห้องประชุมใหญ่');
    at(0, 8, 50); submitRequisition(E1, { [sku('PAP-A4')]: 2, [sku('PST-3X3')]: 5 }, 'เตรียมเวิร์กช็อปลูกค้า');
  } finally { clock = null; }
  // แจ้งเตือนเก่าถือว่าอ่านแล้ว ให้เหลือแค่ของวันนี้/เมื่อวาน
  const cut = Date.now() - 36 * 3600 * 1000;
  for (const n of db.notes) if (toDate(n.created_at).getTime() < cut) n.read_at = n.created_at;
  save();
}

function load() {
  try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; }
  if (!db || !db.users) freshDb();
}

/* =====================================================================
   BPM logic (port of lib/process.php)
   ===================================================================== */
class ProcessError extends Error {}

function notify(userId, reqId, type, message) {
  db.notes.push({ id: nextId('notes'), user_id: userId, requisition_id: reqId, type, message, created_at: stamp(), read_at: null });
}
function addEvent(reqId, step, actorId = null, detail = null) {
  db.events.push({ id: nextId('events'), requisition_id: reqId, step, actor_id: actorId, detail, created_at: stamp() });
}
/** Service Task "Check Stock" */
function checkStock(want) {
  const short = [];
  for (const [id, qty] of Object.entries(want)) {
    const it = item(Number(id));
    if (qty > it.quantity) short.push({ name: it.name, unit: it.unit, want: qty, have: it.quantity });
  }
  return short;
}
const shortageText = (s) => s.map((x) => `${x.name} (ขอ ${x.want} / มี ${x.have} ${x.unit})`).join(', ');

function cleanQty(raw) {
  const want = {};
  for (const [id, v] of Object.entries(raw)) {
    if (String(v).trim() === '') continue;
    const n = Number(v);
    if (!Number.isInteger(n)) continue;
    if (n === 0) continue;
    if (n < 0 || n > 100000) throw new ProcessError('จำนวนต้องเป็นจำนวนเต็มบวก');
    if (!item(Number(id))) throw new ProcessError('มีรายการของที่ไม่อยู่ในระบบ');
    want[id] = (want[id] || 0) + n;
  }
  return want;
}

function submitRequisition(emp, raw, note) {
  const want = cleanQty(raw);
  if (!Object.keys(want).length) throw new ProcessError('กรุณาเลือกของอย่างน้อย 1 รายการ');
  const short = checkStock(want);                     // Service Task: Check Stock
  const status = short.length ? 'out_of_stock' : 'pending';   // Exclusive Gateway
  const id = nextId('reqs');
  db.reqs.push({ id, employee_id: emp.id, manager_id: emp.manager_id, status, note: note || null, decision_note: null, submitted_at: stamp(), decided_at: short.length ? stamp() : null });
  for (const [iid, qty] of Object.entries(want)) db.reqItems.push({ requisition_id: id, item_id: Number(iid), quantity: qty, available_at_submit: item(Number(iid)).quantity });
  addEvent(id, 'submitted', emp.id);
  if (short.length) {
    const txt = shortageText(short);
    addEvent(id, 'stock_insufficient', null, txt);
    notify(emp.id, id, 'out_of_stock', `${reqCode(id)} ถูกปฏิเสธอัตโนมัติ: สต็อกไม่พอ — ${txt}`);
    addEvent(id, 'notified', null, 'แจ้งพนักงาน: สต็อกไม่พอ');
  } else {
    addEvent(id, 'stock_ok');
    notify(emp.manager_id, id, 'pending_approval', `${reqCode(id)} จากคุณ${emp.name} รอคุณพิจารณา`);
    addEvent(id, 'notified', null, 'แจ้งผู้จัดการ: มีคำขอรออนุมัติ');
  }
  save();
  return { id, status, shortage: short.length ? shortageText(short) : '' };
}

function pendingFor(mgr, id) {
  const r = req(id);
  if (!r || r.manager_id !== mgr.id) throw new ProcessError('ไม่พบใบเบิกนี้ในรายการของคุณ');
  if (r.status !== 'pending') throw new ProcessError('ใบเบิกนี้ถูกตัดสินไปแล้ว');
  return r;
}

function approveRequisition(mgr, id, note) {
  const r = pendingFor(mgr, id);
  const want = Object.fromEntries(db.reqItems.filter((l) => l.requisition_id === id).map((l) => [l.item_id, l.quantity]));
  addEvent(id, 'approved', mgr.id, note || null);
  const short = checkStock(want);                     // เช็กซ้ำ
  if (short.length) {
    const txt = shortageText(short);
    Object.assign(r, { status: 'out_of_stock', decision_note: note || null, decided_at: stamp() });
    addEvent(id, 'recheck_insufficient', null, txt);
    notify(r.employee_id, id, 'out_of_stock', `${reqCode(id)} ผู้จัดการอนุมัติแล้ว แต่สต็อกไม่พอในขณะนี้ — ${txt}`);
    addEvent(id, 'notified', null, 'แจ้งพนักงาน: สต็อกไม่พอ');
    save();
    return { status: 'out_of_stock', shortage: txt };
  }
  for (const [iid, qty] of Object.entries(want)) { const it = item(Number(iid)); it.quantity -= qty; it.updated_at = stamp(); }
  Object.assign(r, { status: 'approved', decision_note: note || null, decided_at: stamp() });
  addEvent(id, 'stock_deducted', null, Object.entries(want).map(([iid, q]) => `${item(Number(iid)).name} −${q}`).join(', '));
  notify(r.employee_id, id, 'ready_for_pickup', `${reqCode(id)} อนุมัติแล้ว ของพร้อมให้รับที่คลัง`);
  for (const o of db.users.filter((u) => u.role === 'officer')) notify(o.id, id, 'prepare_items', `${reqCode(id)} ของคุณ${user(r.employee_id).name} อนุมัติแล้ว กรุณาเตรียมของ`);
  addEvent(id, 'notified', null, 'แจ้งพนักงาน (พร้อมรับของ) + เจ้าหน้าที่คลัง (เตรียมของ)');
  save();
  return { status: 'approved', shortage: '' };
}

function rejectRequisition(mgr, id, note) {
  const r = pendingFor(mgr, id);
  Object.assign(r, { status: 'rejected', decision_note: note || null, decided_at: stamp() });
  addEvent(id, 'rejected', mgr.id, note || null);
  notify(r.employee_id, id, 'rejected', `${reqCode(id)} ไม่ได้รับการอนุมัติ${note ? ' เหตุผล: ' + note : ''}`);
  addEvent(id, 'notified', null, 'แจ้งพนักงาน: ไม่อนุมัติ');
  save();
}

/** Process 2: Service Task "Update Stock" */
function restock(officer, raw, note) {
  const add = cleanQty(raw);
  if (!Object.keys(add).length) throw new ProcessError('กรุณาใส่จำนวนที่เติมอย่างน้อย 1 รายการ');
  const id = nextId('restocks');
  db.restocks.push({ id, officer_id: officer.id, note: note || null, created_at: stamp() });
  for (const [iid, qty] of Object.entries(add)) {
    const it = item(Number(iid));
    db.restockItems.push({ restock_id: id, item_id: it.id, quantity_added: qty, balance_before: it.quantity, balance_after: it.quantity + qty });
    it.quantity += qty; it.updated_at = stamp();
  }
  save();
  return id;
}

/* =====================================================================
   Live BPMN (port of lib/bpmn.php)
   ===================================================================== */
function bpTask(id, cx, cy, label, service = false, w = 112, h = 52) {
  const x = cx - w / 2, y = cy - h / 2;
  const lines = label.split('\n');
  const ty = cy - (lines.length - 1) * 7 + 4;
  const text = lines.map((ln, i) => `<text x="${cx}" y="${ty + i * 14}" text-anchor="middle">${e(ln)}</text>`).join('');
  const ic = service
    ? `<g class="bp-gear" transform="translate(${x + 11} ${y + 11})"><circle r="4.2"/><circle r="1.6"/><path d="M0-6.5v2.2M0 4.3v2.2M-6.5 0h2.2M4.3 0h2.2M-4.6-4.6l1.6 1.6M3 3l1.6 1.6M-4.6 4.6l1.6-1.6M3-3l1.6-1.6"/></g>`
    : `<g class="bp-user" transform="translate(${x + 11} ${y + 12})"><circle cy="-2.5" r="2.6"/><path d="M-4.5 5c.6-3 2.3-4.4 4.5-4.4S3.9 2 4.5 5"/></g>`;
  return `<g class="bp-node bp-task" data-id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>${ic}${text}</g>`;
}
function bpGateway(id, cx, cy, label, parallel = false, pos = 'top') {
  const mark = parallel
    ? `<path class="bp-mark" d="M${cx} ${cy - 7}v14M${cx - 7} ${cy}h14"/>`
    : `<path class="bp-mark" d="M${cx - 5} ${cy - 5}l10 10M${cx + 5} ${cy - 5}l-10 10"/>`;
  const ly = pos === 'top' ? cy - 26 : cy + 34;
  const lbl = label ? `<text class="bp-small" x="${cx}" y="${ly}" text-anchor="middle">${e(label)}</text>` : '';
  return `<g class="bp-node bp-gw" data-id="${id}"><path d="M${cx} ${cy - 19}l19 19l-19 19l-19 -19z"/>${mark}${lbl}</g>`;
}
function bpEvent(id, cx, cy, kind, label = '', tone = 'ok', anchor = 'start') {
  const env = kind === 'end' ? `<path class="bp-env" d="M${cx - 6} ${cy - 4}h12v8h-12zM${cx - 6} ${cy - 4}l6 4.5 6-4.5"/>` : '';
  const lx = anchor === 'start' ? cx + 19 : anchor === 'end' ? cx - 19 : cx;
  const ly = anchor === 'middle' ? cy + 28 : cy + 4;
  const lbl = label ? `<text class="bp-small" x="${lx}" y="${ly}" text-anchor="${anchor}">${e(label)}</text>` : '';
  return `<g class="bp-node bp-${kind} bp-tone-${tone}" data-id="${id}"><circle cx="${cx}" cy="${cy}" r="13"/>${env}${lbl}</g>`;
}
function bpFlow(id, pts, label = '', at = null) {
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
  const a = at || pts[0];
  const lbl = label ? `<text class="bp-flow-label" x="${a[0]}" y="${a[1]}">${e(label)}</text>` : '';
  return `<g class="bp-flow" data-id="${id}"><path d="${d}" marker-end="url(#bp-arrow)"/>${lbl}</g>`;
}
function bpLanes(lanes, width, lw = 36) {
  let y = 0, out = '';
  for (const [name, h] of lanes) {
    out += `<rect class="bp-lane" x="0" y="${y}" width="${width}" height="${h}"/><rect class="bp-lane-head" x="0" y="${y}" width="${lw}" height="${h}"/>`
      + `<text class="bp-lane-label" transform="translate(${lw / 2 + 4} ${y + h / 2}) rotate(-90)" text-anchor="middle">${e(name)}</text>`;
    y += h;
  }
  return out;
}
function bpSvg(title, w, h, body, done, current) {
  body = body.replace(/data-id="([a-z0-9_]+)"/g, (m, id) => m + (current.includes(id) ? ' data-state="current"' : done.includes(id) ? ' data-state="done"' : ''));
  return `<svg class="bpmn" viewBox="0 0 ${w} ${h}" role="img" aria-label="${e(title)}" preserveAspectRatio="xMinYMin meet"><defs><marker id="bp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${body}</svg>`;
}
function bpmnProcess1(steps, status) {
  const W = 1290, yE = 50, yS = 165, yM = 300;
  const lanes = bpLanes([['พนักงาน', 100], ['ระบบ', 150], ['ผู้จัดการ', 100]], W);
  const nodes = bpEvent('start', 80, yE, 'start', 'เริ่ม', 'ok', 'middle') + bpTask('submit', 185, yE, 'ส่งคำขอเบิก')
    + bpTask('check', 330, yS, 'เช็กสต็อก', true) + bpGateway('gw1', 455, yS, 'ของพอ?') + bpEvent('end_oos', 455, 225, 'end', 'แจ้ง: สต็อกไม่พอ', 'warn')
    + bpTask('review', 575, yM, 'พิจารณาคำขอ') + bpGateway('gw2', 700, yM, 'อนุมัติ?', false, 'bottom') + bpEvent('end_rej', 700, 225, 'end', 'แจ้ง: ไม่อนุมัติ', 'bad', 'end')
    + bpGateway('gw3', 840, yS, 'ยังพอ?') + bpEvent('end_oos2', 840, 225, 'end', 'แจ้ง: สต็อกไม่พอ', 'warn') + bpTask('deduct', 960, yS, 'ตัดสต็อก', true)
    + bpGateway('par', 1070, yS, '', true) + bpEvent('end_emp', 1135, 130, 'end', 'แจ้งพนักงาน: พร้อมรับ', 'ok') + bpEvent('end_off', 1135, 200, 'end', 'แจ้งคลัง: เตรียมของ', 'ok');
  const flows = bpFlow('f_start', [[93, yE], [127, yE]]) + bpFlow('f_submit', [[241, yE], [330, yE], [330, yS - 27]]) + bpFlow('f_check', [[386, yS], [434, yS]])
    + bpFlow('f_oos', [[455, yS + 19], [455, 210]], 'ไม่พอ', [461, 197]) + bpFlow('f_ok', [[474, yS], [575, yS], [575, yM - 27]], 'พอ', [490, yS - 6])
    + bpFlow('f_review', [[631, yM], [679, yM]]) + bpFlow('f_rej', [[700, yM - 19], [700, 240]], 'ไม่อนุมัติ', [706, 268])
    + bpFlow('f_appr', [[719, yM], [790, yM], [790, yS], [819, yS]], 'อนุมัติ', [727, yM - 6]) + bpFlow('f_oos2', [[840, yS + 19], [840, 210]], 'ไม่พอ', [846, 197])
    + bpFlow('f_deduct', [[859, yS], [902, yS]], 'พอ', [864, yS - 6]) + bpFlow('f_par', [[1016, yS], [1049, yS]])
    + bpFlow('f_emp', [[1070, yS - 19], [1070, 130], [1120, 130]]) + bpFlow('f_off', [[1070, yS + 19], [1070, 200], [1120, 200]]);
  const map = {
    submitted: ['start', 'f_start', 'submit'], stock_ok: ['f_submit', 'check', 'f_check', 'gw1', 'f_ok'],
    stock_insufficient: ['f_submit', 'check', 'f_check', 'gw1', 'f_oos', 'end_oos'], approved: ['review', 'f_review', 'gw2', 'f_appr'],
    rejected: ['review', 'f_review', 'gw2', 'f_rej', 'end_rej'], recheck_insufficient: ['gw3', 'f_oos2', 'end_oos2'],
    stock_deducted: ['gw3', 'f_deduct', 'deduct', 'f_par', 'par', 'f_emp', 'f_off', 'end_emp', 'end_off'],
  };
  const done = steps.flatMap((s) => map[s] || []);
  return bpSvg('แผนผัง BPMN ของ Process 1', W, 350, lanes + flows + nodes, done, status === 'pending' ? ['review'] : []);
}
function bpmnProcess2() {
  const W = 860, yO = 50, yS = 150;
  const lanes = bpLanes([['เจ้าหน้าที่คลัง', 100], ['ระบบ', 100]], W, 36);
  const nodes = (bpEvent('s', 80, yO, 'start', 'ของมาส่ง', 'ok', 'middle') + bpTask('record', 200, yO, 'บันทึกจำนวน\nที่ซื้อมา')
    + bpTask('update', 380, yS, 'บวกเข้าสต็อก', true) + bpTask('summary', 560, yO, 'ดูสรุปยอด\nคงเหลือ') + bpEvent('e', 720, yO, 'start', 'จบ', 'ok', 'middle'))
    .replace('class="bp-node bp-start bp-tone-ok" data-id="e"', 'class="bp-node bp-end bp-plain bp-tone-ok" data-id="e"');
  const flows = bpFlow('a', [[93, yO], [144, yO]]) + bpFlow('b', [[256, yO], [380, yO], [380, yS - 27]]) + bpFlow('c', [[436, yS], [560, yS], [560, yO + 27]]) + bpFlow('d', [[616, yO], [704, yO]]);
  return bpSvg('แผนผัง BPMN ของ Process 2', W, 200, lanes + flows + nodes, ['s', 'record', 'update', 'summary', 'e', 'a', 'b', 'c', 'd'], []);
}

/* =====================================================================
   Layout
   ===================================================================== */
let flashes = [];
const flash = (type, message) => flashes.push({ type, message });

function navFor(role) {
  const home = ['#/', 'ภาพรวม', 'home'];
  return {
    employee: [home, ['#/request/new', 'ขอเบิกของ', 'plus'], ['#/my', 'ใบเบิกของฉัน', 'list']],
    manager: [home, ['#/approvals', 'รออนุมัติ', 'stamp'], ['#/inventory', 'สต็อกทั้งหมด', 'chart']],
    officer: [home, ['#/prepare', 'ของที่ต้องเตรียม', 'truck'], ['#/restock', 'เติมสต็อก', 'refill'], ['#/inventory', 'สต็อกทั้งหมด', 'chart']],
  }[role];
}

function layout(title, subtitle, content, route) {
  const u = me();
  const unread = db.notes.filter((n) => n.user_id === u.id && !n.read_at).length;
  const pend = u.role === 'manager' ? db.reqs.filter((r) => r.manager_id === u.id && r.status === 'pending').length : 0;
  const fl = flashes.map((f) => `<div class="flash flash-${f.type}">${e(f.message)}</div>`).join('');
  flashes = [];
  document.body.className = 'role-' + u.role;
  return `<div class="shell">
  <aside class="sidebar">
    <a class="brand" href="#/">${brandMark()}<span>Requisio</span></a>
    <nav class="nav">${navFor(u.role).map(([href, label, ic]) => `<a href="${href}" class="${route === href ? 'active' : ''}">${icon(ic)}<span>${e(label)}</span>${href === '#/approvals' && pend ? `<b class="count">${pend}</b>` : ''}</a>`).join('')}</nav>
    <div class="me">
      <div class="avatar">${e(u.name[0])}</div>
      <div class="me-text"><strong>${e(u.name)}</strong><span class="role-pill">${e(ROLE[u.role])}</span></div>
      <button class="icon-btn" data-act="logout" title="สลับ role" aria-label="สลับ role">${icon('switch')}</button>
    </div>
  </aside>
  <main class="main">
    <header class="topbar">
      <div><h1>${e(title)}</h1>${subtitle ? `<p class="sub">${e(subtitle)}</p>` : ''}</div>
      <a class="bell ${unread ? 'has' : ''}" href="#/notifications" aria-label="แจ้งเตือน ${unread} รายการ">${icon('bell', 20)}${unread ? `<b>${unread > 9 ? '9+' : unread}</b>` : ''}</a>
    </header>
    ${fl}
    <section class="content">${content}</section>
  </main>
</div>`;
}

const empty = (ic, title, text, btn = '') => `<div class="card empty"><div class="empty-icon">${icon(ic, 28)}</div><h2>${e(title)}</h2><p>${e(text)}</p>${btn}</div>`;

/* =====================================================================
   Pages
   ===================================================================== */
function pageLogin() {
  document.body.className = 'login-page';
  const demos = [['employee1', 'employee', 'user', 'พนักงาน', 'ส่งคำขอเบิกของใช้สำนักงาน'],
    ['manager1', 'manager', 'stamp', 'ผู้จัดการ', 'อนุมัติหรือปฏิเสธคำขอ'], ['officer1', 'officer', 'truck', 'เจ้าหน้าที่คลัง', 'เตรียมของและเติมสต็อก']];
  return `<main class="login">
  <div class="login-brand">${brandMark()}<h1>Requisio</h1><p>ระบบเบิกและเติมสต็อกของใช้สำนักงาน</p></div>
  <div class="divider">เลือก role เพื่อทดลองใช้</div>
  <div class="demo">${demos.map(([u, role, ic, label, desc]) => `<button class="${role}" data-act="login" data-user="${u}"><span class="ic">${icon(ic)}</span><span class="txt"><strong>${label}</strong><span>${desc}</span></span><span class="go">${icon('arrow', 16)}</span></button>`).join('')}</div>
  <div class="demo-more">ต้องการทดสอบ 2 คนขอพร้อมกัน? <button data-act="login" data-user="employee2">เข้าเป็นพนักงานคนที่ 2</button></div>
  <p class="demo-note">เวอร์ชันเดโม: ทำงานในเบราว์เซอร์ ข้อมูลอยู่ในเครื่องคุณ · ตัวจริงเป็น PHP + MySQL</p>
  <p class="login-foot">DSI 111 · Office Supplies Requisition &amp; Restocking BPM</p>
</main>`;
}

function sparkline(days) {
  const W = 560, H = 168, padX = 22, top = 26, bottom = 128;
  const maxV = Math.max(1, ...days.map((d) => d[1]));
  const step = (W - 2 * padX) / (days.length - 1);
  const pts = days.map(([, v], i) => [padX + i * step, bottom - (v / maxV) * (bottom - top)]);
  const line = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  const area = `${line} L${pts.at(-1)[0].toFixed(1)} ${bottom} L${pts[0][0].toFixed(1)} ${bottom} Z`;
  const dn = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="จำนวนใบเบิก 7 วันล่าสุด"><defs><linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5B5BF0" stop-opacity=".22"/><stop offset="1" stop-color="#5B5BF0" stop-opacity="0"/></linearGradient></defs>`
    + `<line class="grid-line" x1="${padX}" x2="${W - padX}" y1="${top}" y2="${top}"/><line class="grid-line" x1="${padX}" x2="${W - padX}" y1="${bottom}" y2="${bottom}"/>`
    + `<path d="${area}" fill="url(#spark-fill)"/><path class="line" d="${line}"/>`
    + days.map(([d, v], i) => `<circle class="dot" cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="3.5"/><text class="val" x="${pts[i][0].toFixed(1)}" y="${(pts[i][1] - 9).toFixed(1)}">${v}</text><text class="day" x="${pts[i][0].toFixed(1)}" y="${bottom + 22}">${i === 6 ? 'วันนี้' : dn[toDate(d + ' 00:00:00').getDay()]}</text>`).join('')
    + '</svg>';
}

function pageHome() {
  const u = me();
  const low = db.items.filter((i) => i.quantity <= i.low_threshold).length;
  const lastRestock = db.restocks.at(-1)?.created_at;
  const isToday = (s) => s && s.slice(0, 10) === today();
  const mine = db.reqs.filter((r) => r.employee_id === u.id);
  const team = db.reqs.filter((r) => r.manager_id === u.id);
  const stats = {
    employee: [['รออนุมัติ', mine.filter((r) => r.status === 'pending').length, 'ใบเบิกที่ส่งไปหาผู้จัดการ', ''],
      ['พร้อมรับของ', mine.filter((r) => r.status === 'approved').length, 'อนุมัติแล้วทั้งหมด', 'ok-text'],
      ['ใบเบิกทั้งหมด', mine.length, 'ตั้งแต่เริ่มใช้งาน', '']],
    manager: [['คำขอรออนุมัติ', team.filter((r) => r.status === 'pending').length, 'ใบเบิกของลูกทีม', ''],
      ['อนุมัติวันนี้', team.filter((r) => r.status === 'approved' && isToday(r.decided_at)).length, 'ตัดสต็อกแล้ว', 'ok-text'],
      ['รายการใกล้หมด', low, 'ต่ำกว่าหรือเท่ากับเกณฑ์', low ? 'warn-text' : ''],
      ['เติมสต็อกล่าสุด', lastRestock ? timeAgo(lastRestock) : '–', 'โดยเจ้าหน้าที่คลัง', 'small-value']],
    officer: [['ต้องเตรียมวันนี้', db.reqs.filter((r) => r.status === 'approved' && isToday(r.decided_at)).length, 'ใบเบิกที่อนุมัติวันนี้', 'ok-text'],
      ['คำขอรออนุมัติ', db.reqs.filter((r) => r.status === 'pending').length, 'อาจต้องเตรียมเร็วๆ นี้', ''],
      ['รายการใกล้หมด', low, 'ควรสั่งซื้อเพิ่ม', low ? 'warn-text' : ''],
      ['เติมสต็อกล่าสุด', lastRestock ? timeAgo(lastRestock) : '–', 'ดูประวัติในหน้าเติมสต็อก', 'small-value']],
  }[u.role];
  const hero = {
    employee: ['ต้องการของใช้อะไรวันนี้?', 'เลือกของและจำนวน ระบบจะเช็กสต็อกให้ทันที ถ้าของพอจะส่งต่อให้ผู้จัดการอนุมัติ', [['#/request/new', 'ขอเบิกของ', 'plus', 1], ['#/my', 'ดูใบเบิกของฉัน', 'list', 0]]],
    manager: ['คำขอจากทีมของคุณ', 'ใบเบิกที่มาถึงคุณผ่านการเช็กสต็อกแล้ว อนุมัติแล้วระบบจะตัดสต็อกและแจ้งทุกฝ่ายอัตโนมัติ', [['#/approvals', 'ไปหน้ารออนุมัติ', 'stamp', 1], ['#/inventory', 'ดูสต็อก', 'chart', 0]]],
    officer: ['ดูแลคลังของใช้', 'เตรียมของตามใบเบิกที่อนุมัติแล้ว และบันทึกของที่ซื้อเข้ามาใหม่', [['#/restock', 'เติมสต็อก', 'refill', 1], ['#/prepare', 'ของที่ต้องเตรียม', 'truck', 0]]],
  }[u.role];
  let charts = '';
  if (u.role !== 'employee') {
    const items = [...db.items].sort((a, b) => (b.quantity <= b.low_threshold) - (a.quantity <= a.low_threshold) || b.quantity - a.quantity);
    const max = Math.max(1, ...items.map((i) => i.quantity));
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); const ds = stamp(d).slice(0, 10);
      days.push([ds, db.reqs.filter((r) => r.submitted_at.slice(0, 10) === ds && (u.role !== 'manager' || r.manager_id === u.id)).length]);
    }
    charts = `<div class="dash"><div class="card"><div class="card-head"><h2>ระดับสต็อก</h2><span class="legend-thr"><i></i>เกณฑ์ใกล้หมด</span></div><div class="stock-chart">`
      + items.map((it) => { const lw = it.quantity <= it.low_threshold; return `<div class="sc-row"><span class="sc-name" title="${e(it.name)}">${e(it.name)}</span><div class="bar ${lw ? 'bar-low' : ''}"><span style="width:${(it.quantity / max * 100).toFixed(1)}%"></span><i class="thr" style="left:${(Math.min(1, it.low_threshold / max) * 100).toFixed(1)}%"></i></div><span class="num ${lw ? 'low' : ''}">${it.quantity} <span class="muted" style="font-family:var(--font)">${e(it.unit)}</span></span></div>`; }).join('')
      + `</div></div><div class="card"><div class="card-head"><h2>ใบเบิก 7 วันล่าสุด</h2><span class="muted">รวม <span class="mono">${days.reduce((s, d) => s + d[1], 0)}</span> ใบ</span></div>${sparkline(days)}</div></div>`;
  }
  const notes = db.notes.filter((n) => n.user_id === u.id).slice(-5).reverse();
  return layout('ภาพรวม', `สวัสดี คุณ${u.name} · ${ROLE[u.role]}`, `
<div class="hero"><h2>${e(hero[0])}</h2><p>${e(hero[1])}</p><div class="actions">${hero[2].map(([h, l, ic, p]) => `<a class="btn ${p ? 'btn-primary' : ''}" href="${h}">${icon(ic, 16)}${e(l)}</a>`).join('')}</div></div>
<div class="grid ${stats.length === 4 ? 'grid-4' : 'grid-3'}">${stats.map(([l, v, h, t]) => `<div class="card stat"><span class="label">${e(l)}</span><span class="value ${t}">${e(v)}</span><span class="hint">${e(h)}</span></div>`).join('')}</div>
${charts}
<div class="card"><div class="card-head"><h2>แจ้งเตือนล่าสุด</h2><a class="muted" href="#/notifications">ดูทั้งหมด</a></div>
${notes.length ? `<div class="notes">${notes.map((n) => `<a class="note note-link ${n.read_at ? '' : 'unread'}" href="${n.requisition_id ? '#/request/' + n.requisition_id : '#/notifications'}"><span class="note-dot"></span><div class="note-body"><span>${e(n.message)}</span><span class="note-time">${e(timeAgo(n.created_at))}</span></div></a>`).join('')}</div>` : '<p class="muted" style="margin:0">ยังไม่มีแจ้งเตือน</p>'}</div>`, '#/');
}

function qtyRows(items, mode) {
  return items.map((it) => {
    const low = it.quantity <= it.low_threshold;
    return `<tr data-stock="${it.quantity}">
<td style="padding-left:20px"><div class="item-name">${e(it.name)}${mode === 'restock' && low ? ' <span class="chip-low">ใกล้หมด</span>' : ''}</div><div class="mono muted" style="font-size:12px">${e(it.sku)}</div></td>
<td class="num"><span class="${low ? 'low' : ''}">${it.quantity}</span> <span class="muted">${e(it.unit)}</span></td>
<td><div class="stepper"><button type="button" class="step" data-d="-1" aria-label="ลด">−</button><input class="input qty" type="number" inputmode="numeric" min="0" step="1" name="qty[${it.id}]" placeholder="0" aria-label="จำนวน ${e(it.name)}"><button type="button" class="step" data-d="1" aria-label="เพิ่ม">+</button></div>${mode === 'request' ? '<div class="over-hint">เกินสต็อก — ระบบจะปฏิเสธอัตโนมัติ</div>' : ''}</td>
${mode === 'restock' ? `<td class="num after" style="padding-right:20px" data-after>${it.quantity}</td>` : ''}</tr>`;
  }).join('');
}

function pageRequestNew() {
  const items = [...db.items].sort((a, b) => a.name.localeCompare(b.name, 'th'));
  return layout('ขอเบิกของ', 'ใส่จำนวนของที่ต้องการ ระบบจะเช็กสต็อกให้ทันทีหลังกดส่ง', `
<form class="stack-lg" data-qty-form="request" data-form="request">
  <div class="card" style="padding:0"><table class="table pick"><thead><tr><th style="padding-left:20px">รายการ</th><th class="num">คงเหลือ</th><th style="width:170px">จำนวนที่ขอ</th></tr></thead><tbody>${qtyRows(items, 'request')}</tbody></table></div>
  <div class="card submit-bar"><div class="field" style="flex:1"><label for="note">เหตุผลการเบิก (ไม่บังคับ)</label><input class="input" id="note" name="note" maxlength="1000" placeholder="เช่น ใช้ประชุมทีมวันศุกร์"></div>
  <div class="submit-side"><span class="muted" data-pick-count>ยังไม่ได้เลือกของ</span><button class="btn btn-primary" data-submit disabled>${icon('arrow', 16)}ส่งคำขอ</button></div></div>
</form>`, '#/request/new');
}

function pageMy() {
  const u = me();
  const rows = db.reqs.filter((r) => r.employee_id === u.id).sort((a, b) => b.id - a.id);
  return layout('ใบเบิกของฉัน', 'ประวัติคำขอทั้งหมดและสถานะล่าสุด', rows.length
    ? `<div class="card" style="padding:0"><table class="table"><thead><tr><th style="padding-left:20px">เลขที่</th><th>รายการ</th><th>สถานะ</th><th style="text-align:right;padding-right:20px">ส่งเมื่อ</th></tr></thead><tbody>${rows.map((r) => `<tr class="row-link" data-href="#/request/${r.id}"><td style="padding-left:20px"><a class="mono" href="#/request/${r.id}">${reqCode(r.id)}</a></td><td>${e(summary(linesOf(r.id)))}</td><td>${badge(r.status)}</td><td class="muted" style="text-align:right;padding-right:20px">${e(thaiDate(r.submitted_at))}</td></tr>`).join('')}</tbody></table></div>`
    : empty('list', 'ยังไม่มีใบเบิก', 'เริ่มขอเบิกของใช้สำนักงานได้เลย', `<a class="btn btn-primary" href="#/request/new">${icon('plus', 16)}ขอเบิกของ</a>`), '#/my');
}

function reqCard(r, opts) {
  const ls = linesOf(r.id);
  return `<a class="card req-card" href="#/request/${r.id}">
<div class="req-card-top"><span class="mono code">${reqCode(r.id)}</span>${opts.badge ? badge(r.status) : `<span class="muted">${e(timeAgo(r.submitted_at))}</span>`}</div>
<div class="req-card-who">${opts.prefix || ''}${e(user(r.employee_id).name)}</div>
<ul class="chips">${ls.map((l) => `<li class="${opts.warn && l.quantity > l.stock_now ? 'chip-warn' : ''}">${e(l.name)} <b>×${l.quantity}</b>${opts.unit ? ` <span class="muted">${e(l.unit)}</span>` : ''}</li>`).join('')}</ul>
${opts.note ? `<p class="muted req-note">${opts.note}</p>` : ''}${opts.go ? `<span class="req-card-go">พิจารณา ${icon('arrow', 15)}</span>` : ''}</a>`;
}

function pageApprovals() {
  const u = me();
  const pending = db.reqs.filter((r) => r.manager_id === u.id && r.status === 'pending').sort((a, b) => a.id - b.id);
  const recent = db.reqs.filter((r) => r.manager_id === u.id && r.status !== 'pending' && db.events.some((ev) => ev.requisition_id === r.id && ev.actor_id === u.id)).sort((a, b) => b.decided_at.localeCompare(a.decided_at)).slice(0, 8);
  return layout('รออนุมัติ', 'ใบเบิกของลูกทีมที่ผ่านการเช็กสต็อกแล้ว เรียงจากเก่าไปใหม่', (pending.length
    ? `<div class="req-list">${pending.map((r) => reqCard(r, { warn: 1, go: 1, note: r.note ? `“${e(r.note)}”` : '' })).join('')}</div>`
    : empty('check', 'ไม่มีคำขอค้าง', 'ใบเบิกใหม่ที่ผ่านการเช็กสต็อกจะมาแสดงที่นี่'))
    + (recent.length ? `<div class="card" style="padding:0"><div class="card-head" style="padding:18px 20px 0"><h2>ตัดสินล่าสุด</h2></div><table class="table"><tbody>${recent.map((r) => `<tr><td style="padding-left:20px"><a class="mono" href="#/request/${r.id}">${reqCode(r.id)}</a></td><td>${e(user(r.employee_id).name)}</td><td class="muted">${e(summary(linesOf(r.id)))}</td><td>${badge(r.status)}</td><td class="muted" style="padding-right:20px;text-align:right">${e(timeAgo(r.decided_at))}</td></tr>`).join('')}</tbody></table></div>` : ''), '#/approvals');
}

function pagePrepare() {
  const rows = db.reqs.filter((r) => r.status === 'approved').sort((a, b) => b.decided_at.localeCompare(a.decided_at));
  return layout('ของที่ต้องเตรียม', 'ใบเบิกที่ผู้จัดการอนุมัติแล้ว ระบบตัดสต็อกให้แล้ว เตรียมของให้พนักงานมารับ', rows.length
    ? `<div class="req-list">${rows.map((r) => reqCard(r, { badge: 1, unit: 1, prefix: 'ให้คุณ', note: `อนุมัติโดยคุณ${e(user(r.manager_id).name)} · ${e(timeAgo(r.decided_at))}` })).join('')}</div>`
    : empty('truck', 'ยังไม่มีของที่ต้องเตรียม', 'เมื่อผู้จัดการอนุมัติใบเบิก จะมาแสดงที่นี่และมีแจ้งเตือน'), '#/prepare');
}

function pageRequest(id, just) {
  const u = me();
  const r = req(id);
  const can = r && ({ employee: r.employee_id === u.id, manager: r.manager_id === u.id, officer: true }[u.role]);
  if (!can) return layout('ไม่พบใบเบิก', null, empty('x', 'ไม่พบใบเบิกนี้', 'ใบเบิกอาจไม่มีอยู่ หรือคุณไม่มีสิทธิ์ดู', '<a class="btn" href="#/">กลับหน้าภาพรวม</a>'));
  const canDecide = u.role === 'manager' && r.status === 'pending' && r.manager_id === u.id;
  const lines = linesOf(id);
  const events = db.events.filter((ev) => ev.requisition_id === id);
  const stampText = { approved: 'อนุมัติ', rejected: 'ไม่อนุมัติ', out_of_stock: 'สต็อกไม่พอ' }[r.status];
  const justNow = just === r.status;
  return layout(reqCode(id), `ส่งเมื่อ ${thaiDate(r.submitted_at)} · โดยคุณ${user(r.employee_id).name}`, `
<div class="req-head">${badge(r.status)}${r.decided_at ? `<span class="muted">ตัดสินเมื่อ ${e(thaiDate(r.decided_at))}</span>` : ''}</div>
<div class="card bpmn-card"><div class="card-head"><h2>${icon('flow', 16)} เส้นทางใน BPMN</h2><div class="bp-legend"><span><i class="lg-done"></i>เดินผ่านแล้ว</span>${r.status === 'pending' ? '<span><i class="lg-current"></i>กำลังรอ</span>' : ''}<span><i class="lg-idle"></i>ไม่ได้ผ่าน</span></div></div>
<div class="bpmn-scroll">${bpmnProcess1(events.map((ev) => ev.step), r.status)}</div></div>
<div class="grid req-grid"><div class="stack-lg">
  <div class="card req-paper ${justNow && r.status === 'out_of_stock' ? 'shake' : ''}" style="padding:0">
    ${stampText ? `<div class="stamp stamp-${r.status} ${justNow ? 'slam' : ''}" aria-hidden="true"><span>${stampText}</span><small>${reqCode(id)}</small></div>` : ''}
    <div class="card-head" style="padding:18px 20px 0"><h2>รายการที่ขอ</h2></div>
    <table class="table"><thead><tr><th style="padding-left:20px">รายการ</th><th class="num">ขอ</th><th class="num">สต็อกตอนส่ง</th><th class="num" style="padding-right:20px">สต็อกตอนนี้</th></tr></thead><tbody>
    ${lines.map((l) => { const short = l.quantity > l.available_at_submit; return `<tr><td style="padding-left:20px">${e(l.name)}</td><td class="num"><strong>${l.quantity}</strong> <span class="muted">${e(l.unit)}</span></td><td class="num ${short ? 'warn-text' : ''}">${l.available_at_submit}${short ? ' ✕' : ''}</td>${justNow && r.status === 'approved' ? `<td class="num" style="padding-right:20px"><span class="countdown" data-from="${l.stock_now + l.quantity}" data-to="${l.stock_now}">${l.stock_now + l.quantity}</span></td>` : `<td class="num muted" style="padding-right:20px">${l.stock_now}</td>`}</tr>`; }).join('')}
    </tbody></table>
  </div>
  ${canDecide ? `<form class="card decide" data-form="decide" data-id="${id}"><div class="card-head"><h2>พิจารณาคำขอ</h2><span class="muted">อนุมัติแล้วระบบจะเช็กสต็อกซ้ำและตัดสต็อกทันที</span></div>
  <div class="field"><label for="decision_note">หมายเหตุถึงพนักงาน (ไม่บังคับ)</label><input class="input" id="decision_note" name="decision_note" maxlength="1000" placeholder="เช่น อนุมัติ ใช้ให้คุ้มนะ"></div>
  <div class="decide-actions"><button class="btn btn-bad" name="action" value="reject">${icon('x', 16)}ไม่อนุมัติ</button><button class="btn btn-ok" name="action" value="approve">${icon('check', 16)}อนุมัติ</button></div></form>` : ''}
</div><div class="stack-lg">
  <div class="card info"><dl><dt>ผู้ขอ</dt><dd>${e(user(r.employee_id).name)}</dd><dt>ผู้อนุมัติ</dt><dd>${e(user(r.manager_id)?.name ?? '–')}</dd><dt>เหตุผลการเบิก</dt><dd>${e(r.note ?? '–')}</dd>${r.decision_note ? `<dt>หมายเหตุผู้จัดการ</dt><dd>${e(r.decision_note)}</dd>` : ''}</dl></div>
  <div class="card"><div class="card-head"><h2>เส้นทางของใบเบิก</h2></div><ol class="timeline">
  ${events.map((ev) => `<li class="tl-${ev.step}"><span class="tl-dot"></span><div><div>${e(EVENT[ev.step])}${ev.actor_id ? ` <span class="muted">· ${e(user(ev.actor_id).name)}</span>` : ' <span class="sys">ระบบ</span>'}</div>${ev.detail ? `<div class="muted tl-detail">${e(ev.detail)}</div>` : ''}<div class="note-time mono">${e(ev.created_at.slice(11, 19))} · ${e(thaiDate(ev.created_at, false))}</div></div></li>`).join('')}
  ${r.status === 'pending' ? '<li class="tl-waiting"><span class="tl-dot"></span><div>รอผู้จัดการพิจารณา…</div></li>' : ''}</ol></div>
</div></div>`, '');
}

function pageRestock() {
  const items = [...db.items].sort((a, b) => a.name.localeCompare(b.name, 'th'));
  const hist = [...db.restocks].reverse().slice(0, 6);
  return layout('เติมสต็อก', 'บันทึกของที่ซื้อเข้ามาใหม่ ระบบจะบวกเข้ากับยอดคงเหลือให้ทันที', `
<form class="stack-lg" data-qty-form="restock" data-form="restock">
  <div class="card" style="padding:0"><table class="table pick"><thead><tr><th style="padding-left:20px">รายการ</th><th class="num">คงเหลือตอนนี้</th><th style="width:170px">จำนวนที่เติม</th><th class="num" style="padding-right:20px">หลังเติม</th></tr></thead><tbody>${qtyRows(items, 'restock')}</tbody></table></div>
  <div class="card submit-bar"><div class="field" style="flex:1"><label for="note">หมายเหตุ (ไม่บังคับ)</label><input class="input" id="note" name="note" maxlength="1000" placeholder="เช่น เลขใบส่งของ INV-2026-118"></div>
  <div class="submit-side"><span class="muted" data-pick-count>ยังไม่ได้เลือกของ</span><button class="btn btn-primary" data-submit disabled>${icon('refill', 16)}บันทึกการเติม</button></div></div>
</form>
${hist.length ? `<div class="card" style="padding:0"><div class="card-head" style="padding:18px 20px 0"><h2>ประวัติการเติมล่าสุด</h2></div><table class="table"><tbody>${hist.map((h) => { const ls = db.restockItems.filter((x) => x.restock_id === h.id); return `<tr class="row-link" data-href="#/restock/${h.id}"><td style="padding-left:20px"><a class="mono code" href="#/restock/${h.id}">${restockCode(h.id)}</a></td><td>${ls.length} รายการ · รวม <span class="mono">+${ls.reduce((s, x) => s + x.quantity_added, 0)}</span></td><td class="muted">${e(h.note ?? '')}</td><td class="muted" style="text-align:right;padding-right:20px">${e(user(h.officer_id).name)} · ${e(timeAgo(h.created_at))}</td></tr>`; }).join('')}</tbody></table></div>` : ''}`, '#/restock');
}

function pageRestockSummary(id) {
  const rs = db.restocks.find((x) => x.id === id);
  if (!rs) return layout('ไม่พบการเติมสต็อก', null, empty('x', 'ไม่พบรายการนี้', '', '<a class="btn" href="#/restock">กลับหน้าเติมสต็อก</a>'));
  const lines = db.restockItems.filter((x) => x.restock_id === id).map((x) => ({ ...x, ...item(x.item_id), sku: item(x.item_id).sku }));
  const touched = new Set(lines.map((l) => l.item_id));
  const all = [...db.items].sort((a, b) => a.name.localeCompare(b.name, 'th'));
  const max = Math.max(1, ...all.map((i) => i.quantity));
  return layout(`${restockCode(id)} · สรุปการเติมสต็อก`, `บันทึกเมื่อ ${thaiDate(rs.created_at)} · โดยคุณ${user(rs.officer_id).name}`, `
<div class="grid grid-3"><div class="card stat"><span class="label">รายการที่เติม</span><span class="value">${lines.length}</span><span class="hint">ชนิดของ</span></div>
<div class="card stat"><span class="label">จำนวนรวมที่เพิ่ม</span><span class="value ok-text">+${lines.reduce((s, l) => s + l.quantity_added, 0)}</span><span class="hint">หน่วยรวมทุกรายการ</span></div>
<div class="card stat"><span class="label">หมายเหตุ</span><span class="value" style="font:500 16px/1.5 var(--font)">${e(rs.note ?? '–')}</span><span class="hint">เช่น เลขใบส่งของ</span></div></div>
<div class="card bpmn-card"><div class="card-head"><h2>${icon('flow', 16)} เส้นทางใน BPMN</h2><div class="bp-legend"><span><i class="lg-done"></i>ครบทุกขั้น</span></div></div><div class="bpmn-scroll bpmn-sm">${bpmnProcess2()}</div></div>
<div class="card" style="padding:0"><div class="card-head" style="padding:18px 20px 0"><h2>ยอดที่เปลี่ยน</h2><span class="muted" style="padding-right:20px">ก่อน → เพิ่ม → หลัง</span></div><table class="table"><tbody>
${lines.map((l) => `<tr><td style="padding-left:20px"><div class="item-name">${e(l.name)}</div><div class="mono muted" style="font-size:12px">${e(l.sku)}</div></td><td class="num muted">${l.balance_before}</td><td class="num ok-text">+${l.quantity_added}</td><td class="num" style="width:40px;color:var(--faint)">${icon('arrow', 15)}</td><td class="num" style="padding-right:20px"><strong>${l.balance_after}</strong> <span class="muted">${e(l.unit)}</span></td></tr>`).join('')}
</tbody></table></div>
<div class="card" style="padding:0"><div class="card-head" style="padding:18px 20px 0"><h2>สต็อกทั้งหมดตอนนี้</h2><span class="muted" style="padding-right:20px">ไฮไลต์ = รายการที่เพิ่งเติม</span></div><table class="table"><tbody>
${all.map((it) => { const lw = it.quantity <= it.low_threshold, hit = touched.has(it.id); return `<tr class="${hit ? 'hit' : ''}"><td style="padding-left:20px;width:34%">${e(it.name)}</td><td><div class="bar ${lw ? 'bar-low' : ''} ${hit ? 'bar-hit' : ''}"><span style="width:${(it.quantity / max * 100).toFixed(1)}%"></span></div></td><td class="num" style="padding-right:20px;width:120px"><span class="${lw ? 'low' : ''}">${it.quantity}</span> <span class="muted">${e(it.unit)}</span></td></tr>`; }).join('')}
</tbody></table></div>
<div style="display:flex;gap:10px"><a class="btn btn-primary" href="#/restock">${icon('refill', 16)}เติมสต็อกอีกครั้ง</a><a class="btn" href="#/inventory">${icon('chart', 16)}ดูสต็อกทั้งหมด</a></div>`, '#/restock');
}

function pageInventory() {
  const u = me();
  const items = [...db.items].sort((a, b) => (b.quantity <= b.low_threshold) - (a.quantity <= a.low_threshold) || a.name.localeCompare(b.name, 'th'));
  const max = Math.max(1, ...items.map((i) => i.quantity));
  const low = items.filter((i) => i.quantity <= i.low_threshold).length;
  return layout('สต็อกทั้งหมด', 'ยอดคงเหลือปัจจุบัน รายการที่ใกล้หมดอยู่ด้านบน', `
<div class="grid grid-3"><div class="card stat"><span class="label">ชนิดของในคลัง</span><span class="value">${items.length}</span><span class="hint">รายการ</span></div>
<div class="card stat"><span class="label">ใกล้หมด</span><span class="value ${low ? 'warn-text' : ''}">${low}</span><span class="hint">ต่ำกว่าหรือเท่ากับเกณฑ์</span></div>
<div class="card stat"><span class="label">มากที่สุด</span><span class="value">${max}</span><span class="hint">หน่วย (ใช้เป็นสเกลของแถบ)</span></div></div>
<div class="card" style="padding:0"><table class="table"><thead><tr><th style="padding-left:20px">รายการ</th><th>ระดับสต็อก</th><th class="num">คงเหลือ</th><th class="num">เกณฑ์ใกล้หมด</th><th style="text-align:right;padding-right:20px">อัปเดตล่าสุด</th></tr></thead><tbody>
${items.map((it) => { const lw = it.quantity <= it.low_threshold; return `<tr><td style="padding-left:20px"><div class="item-name">${e(it.name)}${lw ? ' <span class="chip-low">ใกล้หมด</span>' : ''}</div><div class="mono muted" style="font-size:12px">${e(it.sku)}</div></td><td style="width:32%"><div class="bar ${lw ? 'bar-low' : ''}"><span style="width:${(it.quantity / max * 100).toFixed(1)}%"></span></div></td><td class="num"><span class="${lw ? 'low' : ''}">${it.quantity}</span> <span class="muted">${e(it.unit)}</span></td><td class="num muted">${it.low_threshold}</td><td class="muted" style="text-align:right;padding-right:20px">${e(timeAgo(it.updated_at))}</td></tr>`; }).join('')}
</tbody></table></div>${u.role === 'officer' ? `<div><a class="btn btn-primary" href="#/restock">${icon('refill', 16)}เติมสต็อก</a></div>` : ''}`, '#/inventory');
}

function pageNotifications() {
  const u = me();
  const notes = db.notes.filter((n) => n.user_id === u.id).reverse();
  const tone = { out_of_stock: ['alert', 'warn'], pending_approval: ['stamp', 'accent'], rejected: ['x', 'bad'], ready_for_pickup: ['check', 'ok'], prepare_items: ['truck', 'ok'] };
  const html = layout('แจ้งเตือน', 'ข้อความจากระบบตามขั้นตอนของใบเบิก', `<div class="card">${notes.length ? `<div class="notes">${notes.map((n) => { const [ic, t] = tone[n.type]; return `<a class="note note-link ${n.read_at ? '' : 'unread'}" href="${n.requisition_id ? '#/request/' + n.requisition_id : '#/notifications'}"><span class="note-ic tone-${t}">${icon(ic, 16)}</span><div class="note-body"><span>${e(n.message)}</span><span class="note-time">${e(timeAgo(n.created_at))}</span></div>${n.read_at ? '' : '<span class="new-pill">ใหม่</span>'}</a>`; }).join('')}</div>` : `<div class="empty" style="padding:32px"><div class="empty-icon">${icon('bell', 26)}</div><h2>ยังไม่มีแจ้งเตือน</h2></div>`}</div>`, '');
  for (const n of notes) if (!n.read_at) n.read_at = stamp();      // เปิดหน้านี้ = อ่านแล้ว
  save();
  return html;
}

const forbidden = () => layout('ไม่มีสิทธิ์เข้าหน้านี้', null, empty('lock', 'หน้านี้สำหรับ role อื่น', `คุณเข้าสู่ระบบเป็น ${ROLE[me().role]} ซึ่งไม่มีสิทธิ์เปิดหน้านี้`, '<a class="btn" href="#/">กลับหน้าภาพรวม</a>'));

/* =====================================================================
   Router
   ===================================================================== */
function render() {
  const [path, query] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(query || '');
  const u = me();
  let html;
  if (!u) html = pageLogin();
  else {
    const only = (...roles) => roles.includes(u.role);
    let m;
    if (path === '/' || path === '') html = pageHome();
    else if (path === '/request/new') html = only('employee') ? pageRequestNew() : forbidden();
    else if (path === '/my') html = only('employee') ? pageMy() : forbidden();
    else if (path === '/approvals') html = only('manager') ? pageApprovals() : forbidden();
    else if (path === '/prepare') html = only('officer') ? pagePrepare() : forbidden();
    else if (path === '/restock') html = only('officer') ? pageRestock() : forbidden();
    else if ((m = path.match(/^\/restock\/(\d+)$/))) html = only('officer') ? pageRestockSummary(Number(m[1])) : forbidden();
    else if (path === '/inventory') html = only('officer', 'manager') ? pageInventory() : forbidden();
    else if (path === '/notifications') html = pageNotifications();
    else if ((m = path.match(/^\/request\/(\d+)$/))) html = pageRequest(Number(m[1]), params.get('just'));
    else html = pageHome();
  }
  $app.innerHTML = html + (new URLSearchParams(location.search).has('shot') ? '' : `<div class="demo-pill"><span><b>Demo</b> · ข้อมูลเก็บในเบราว์เซอร์นี้</span><button data-act="reset">รีเซ็ตข้อมูล</button></div>`);
  scrollTo(0, 0);
  afterRender();
}
const go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

/* ---------- interactions after each render (port of assets/app.js) ---------- */
function afterRender() {
  const form = document.querySelector('[data-qty-form]');
  if (form) {
    const rows = [...form.querySelectorAll('tbody tr')];
    const countEl = form.querySelector('[data-pick-count]');
    const submit = form.querySelector('[data-submit]');
    const checkOver = form.dataset.qtyForm === 'request';
    const refresh = () => {
      let picked = 0, over = 0;
      for (const tr of rows) {
        const v = Math.max(0, parseInt(tr.querySelector('.qty').value, 10) || 0);
        const isOver = checkOver && v > Number(tr.dataset.stock);
        const after = tr.querySelector('[data-after]');
        if (after) { after.textContent = Number(tr.dataset.stock) + v; after.classList.toggle('grow', v > 0); }
        tr.classList.toggle('picked', v > 0); tr.classList.toggle('over', isOver);
        if (v > 0) picked++; if (isOver) over++;
      }
      countEl.textContent = picked === 0 ? 'ยังไม่ได้เลือกของ' : `เลือก ${picked} รายการ` + (over ? ` · เกินสต็อก ${over} รายการ` : '');
      countEl.classList.toggle('warn-text', over > 0);
      submit.disabled = picked === 0;
    };
    form.addEventListener('click', (ev) => {
      const b = ev.target.closest('.step'); if (!b) return;
      const input = b.parentElement.querySelector('.qty');
      const v = Math.max(0, (parseInt(input.value, 10) || 0) + Number(b.dataset.d));
      input.value = v === 0 ? '' : v; refresh();
    });
    form.addEventListener('input', refresh);
    refresh();
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = document.querySelector('.stamp.slam');
  if (st && !reduce) setTimeout(() => st.closest('.req-paper')?.classList.add('thud'), 560);
  for (const el of document.querySelectorAll('.countdown')) {
    const from = Number(el.dataset.from), to = Number(el.dataset.to);
    if (reduce || from === to) { el.textContent = to; el.classList.add('done'); continue; }
    const start = performance.now() + 750, dur = 900;
    const tick = (now) => { const t = Math.min(1, Math.max(0, (now - start) / dur)); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(tick); else el.classList.add('done'); };
    requestAnimationFrame(tick);
  }
}

document.addEventListener('click', (ev) => {
  const a = ev.target.closest('[data-act]');
  if (a) {
    const act = a.dataset.act;
    if (act === 'login') { db.session = user(db.users.find((u) => u.username === a.dataset.user).id).id; save(); go('#/'); }
    if (act === 'logout') { db.session = null; save(); go('#/'); }
    if (act === 'reset' && confirm('ล้างข้อมูลเดโมทั้งหมดแล้วเริ่มใหม่?')) { localStorage.removeItem(KEY); freshDb(); go('#/'); }
    return;
  }
  const row = ev.target.closest('[data-href]');
  if (row && !ev.target.closest('a')) location.hash = row.dataset.href;
});

document.addEventListener('submit', (ev) => {
  const form = ev.target;
  ev.preventDefault();
  const fd = new FormData(form);
  const qty = {};
  for (const [k, v] of fd) { const m = k.match(/^qty\[(\d+)\]$/); if (m) qty[m[1]] = v; }
  const note = String(fd.get('note') ?? '').trim().slice(0, 1000);
  try {
    if (form.dataset.form === 'request') {
      const res = submitRequisition(me(), qty, note);
      if (res.status === 'pending') flash('ok', `${reqCode(res.id)} ผ่านการเช็กสต็อกแล้ว ส่งต่อให้ผู้จัดการพิจารณา`);
      else flash('warn', `${reqCode(res.id)} ถูกปฏิเสธอัตโนมัติ: สต็อกไม่พอ — ${res.shortage}`);
      go(`#/request/${res.id}?just=${res.status}`);
    } else if (form.dataset.form === 'restock') {
      const id = restock(me(), qty, note);
      flash('ok', `${restockCode(id)} บันทึกการเติมสต็อกเรียบร้อย`);
      go(`#/restock/${id}`);
    } else if (form.dataset.form === 'decide') {
      const id = Number(form.dataset.id);
      const dn = String(fd.get('decision_note') ?? '').trim().slice(0, 1000);
      if (ev.submitter?.value === 'approve') {
        const res = approveRequisition(me(), id, dn);
        if (res.status === 'approved') flash('ok', `${reqCode(id)} อนุมัติแล้ว ตัดสต็อกและแจ้งพนักงาน + เจ้าหน้าที่คลังเรียบร้อย`);
        else flash('warn', `${reqCode(id)} อนุมัติไม่สำเร็จ: สต็อกไม่พอแล้ว — ${res.shortage}`);
        go(`#/request/${id}?just=${res.status}`);
      } else {
        rejectRequisition(me(), id, dn);
        flash('bad', `${reqCode(id)} ไม่อนุมัติ แจ้งพนักงานแล้ว`);
        go(`#/request/${id}?just=rejected`);
      }
    }
  } catch (err) {
    if (!(err instanceof ProcessError)) throw err;
    flash('bad', err.message);
    render();
  }
});

window.addEventListener('hashchange', render);
load();
{ const as = new URLSearchParams(location.search).get('as'); const u = as && db.users.find((x) => x.username === as); if (u) { db.session = u.id; save(); } }
render();
