/*
 * Getaway — interactive demo (runs fully in the browser)
 * Port of the PHP + MySQL lab app (lib/leave.php, lib/bpmn.php, lib/widgets.php, assets/getaway.js).
 * Tables follow the lab ER diagram: employee · leave_request · leave_register. Data lives in localStorage.
 */
'use strict';

/* =====================================================================
   Helpers
   ===================================================================== */
const KEY = 'getaway-demo-v1';
const $app = document.getElementById('app');
const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
let clock = null;
const nowDate = () => (clock ? new Date(clock) : new Date());
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const today = () => ymd(nowDate());
const isWeekend = (s) => [0, 6].includes(parse(s).getDay());
const TH_M = ['', 'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const TH_MF = ['', 'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const TH_D = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
const thDate = (s, withDay = false) => { const d = parse(s); const t = `${d.getDate()} ${TH_M[d.getMonth() + 1]} ${String(d.getFullYear() + 543).slice(-2)}`; return withDay ? `${TH_D[d.getDay()]} ${t}` : t; };
const thRange = (a, b) => (a === b ? thDate(a) : a.slice(0, 7) === b.slice(0, 7) ? `${parse(a).getDate()}–${thDate(b)}` : `${thDate(a)} – ${thDate(b)}`);
const leaveCode = (id) => 'GA' + String(id).padStart(4, '0');
const MAX_RANGE_DAYS = 60;
function countWorkdays(a, b) { let n = 0; for (let d = a; d <= b; d = addDays(d, 1)) if (!isWeekend(d)) n++; return n; }

const ICONS = {
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  plane: '<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5-1.5 1.5-2.5-7.5-3 3V20l-1.5 1.5L6 18l-3.5-1.5L4 15h2.5l4-1.5Z"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3Z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  stamp: '<path d="M9 3h6l-1 7h-4L9 3Z"/><path d="M5 14h14v4H5zM7 21h10"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.6 5.2"/>',
  switch: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  check: '<path d="m5 12 5 5L20 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>',
  flow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/>',
  palm: '<path d="M12 21c0-6 .5-9 1.5-12"/><path d="M13.5 9C11 6 7 6 4 8c3-.5 6 0 9.5 1Z"/><path d="M13.5 9c1-3.5 4-5 7.5-4.5-3 1-5.5 2.5-7.5 4.5Z"/><path d="M13.5 9c3 0 6 1.5 7 4.5-2.5-2-4.5-3-7-4.5Z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
};
const icon = (n, s = 18) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const brand = () => `<span class="brand-sun">${icon('sun', 20)}</span><span class="brand-word">Getaway</span>`;

/* =====================================================================
   Data (ตาราง employee / leave_request / leave_register ตาม ER)
   ===================================================================== */
let db;
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
const nextId = (t) => (db.seq[t] = (db.seq[t] || 0) + 1);
const emp = (id) => db.employee.find((x) => x.employee_id === id);
const me = () => (db.session ? emp(db.session) : null);
const isManager = (u) => u.position === 'Manager';
const fullName = (u) => `${u.employee_name} ${u.employee_surname}`;
const withEmp = (r) => ({ ...r, ...emp(r.employee_id), request_id: r.request_id });
const leaves = (filter = () => true) => db.leave_request.filter(filter).map(withEmp);

function freshDb() {
  db = { seq: {}, employee: [], leave_request: [], leave_register: [], session: null };
  for (const [u, n, s, p, d] of [['manager1', 'สมหญิง', 'ใจงาม', 'Manager', 0], ['staff1', 'ภูมิ', 'ทะเลใส', 'Staff', 10],
    ['staff2', 'ดาว', 'ฟ้าคราม', 'Designer', 3], ['staff3', 'ต้นกล้า', 'ภูผา', 'Developer', 12]]) {
    db.employee.push({ employee_id: nextId('employee'), employee_name: n, employee_surname: s, position: p, username: u, remaining_leave_days: d });
  }
  // ประวัติตัวอย่าง (ชื่อสมมติ) — ทำผ่านกติกาเดียวกับตัวจริง
  const M = emp(1), S1 = emp(2), S2 = emp(3), S3 = emp(4);
  // วันจันทร์นับจากวันนี้จริง (ไม่ใช่นาฬิกาย้อนหลัง)
  const mon = (weeks) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 7 * weeks); return ymd(d); };
  const at = (daysAgo) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(10, 0, 0, 0); clock = d.getTime(); };
  try {
    at(30); let r = submitLeave(S1, mon(-3), addDays(mon(-3), 2)); approveLeave(M, r.id);          // ภูมิ ลาไปแล้ว 3 วัน
    at(10); r = submitLeave(S3, addDays(mon(1), 3), addDays(mon(1), 4)); approveLeave(M, r.id);    // ต้นกล้า ลาสัปดาห์หน้า
    at(9); r = submitLeave(S3, mon(3), addDays(mon(3), 4)); rejectLeave(M, r.id, 'ช่วงนั้นมีส่งงานลูกค้า ขอเลื่อนเป็นเดือนหน้า');
    at(6); submitLeave(S2, mon(2), addDays(mon(2), 4));                                            // ดาว ขอ 5 มี 3 → ปฏิเสธอัตโนมัติ
    at(2); submitLeave(S2, addDays(mon(1), 1), addDays(mon(1), 2));                                // ดาว รออนุมัติ
    at(1); submitLeave(S1, mon(2), addDays(mon(2), 1));                                            // ภูมิ รออนุมัติ
  } finally { clock = null; }
  save();
}
function load() { try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; } if (!db || !db.employee) freshDb(); }

/* =====================================================================
   Leave logic (port of lib/leave.php — ตาม BPMN ในสไลด์)
   ===================================================================== */
class LeaveError extends Error {}
const pendingDays = (id) => db.leave_request.filter((r) => r.employee_id === id && r.status === 'pending').reduce((s, r) => s + r.leave_days, 0);
const usedDaysThisYear = (id) => db.leave_request.filter((r) => r.employee_id === id && r.status === 'approved' && r.start_date.slice(0, 4) === today().slice(0, 4)).reduce((s, r) => s + r.leave_days, 0);
const validDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && ymd(parse(s)) === s;

/** Employee: Submit Leave Request → System: Check Leave Balance → Gateway */
function submitLeave(u, start, end) {
  if (!validDate(start) || !validDate(end)) throw new LeaveError('กรุณาเลือกวันที่ลาบนปฏิทิน');
  if (end < start) throw new LeaveError('วันสุดท้ายต้องไม่ก่อนวันแรก');
  if (start < today()) throw new LeaveError('ขอลาย้อนหลังไม่ได้');
  if ((parse(end) - parse(start)) / 864e5 >= MAX_RANGE_DAYS) throw new LeaveError(`ขอลาได้ครั้งละไม่เกิน ${MAX_RANGE_DAYS} วันตามปฏิทิน`);
  const days = countWorkdays(start, end);
  if (days === 0) throw new LeaveError('ช่วงที่เลือกเป็นวันเสาร์-อาทิตย์ทั้งหมด ไม่ต้องลา');
  if (db.leave_request.some((r) => r.employee_id === u.employee_id && ['pending', 'approved'].includes(r.status) && r.start_date <= end && r.end_date >= start)) {
    throw new LeaveError('ช่วงวันนี้ทับกับใบลาที่ส่งไปแล้ว');
  }
  const available = emp(u.employee_id).remaining_leave_days - pendingDays(u.employee_id);
  const id = nextId('leave_request');
  if (days > available) {
    const reason = `ระบบปฏิเสธอัตโนมัติ: วันลาคงเหลือไม่พอ (ขอ ${days} วัน / ใช้ได้ ${Math.max(0, available)} วัน)`;
    db.leave_request.push({ request_id: id, employee_id: u.employee_id, start_date: start, end_date: end, leave_days: days, approved: null, reject_reason: reason, status: 'rejected' });
    save();
    return { id, status: 'rejected', reason, days };
  }
  db.leave_request.push({ request_id: id, employee_id: u.employee_id, start_date: start, end_date: end, leave_days: days, approved: null, reject_reason: null, status: 'pending' });
  save();
  return { id, status: 'pending', reason: null, days };
}
function lockPending(id) {
  const r = db.leave_request.find((x) => x.request_id === id);
  if (!r) throw new LeaveError('ไม่พบใบลานี้');
  if (r.status !== 'pending') throw new LeaveError('ใบลานี้ถูกพิจารณาไปแล้ว');
  return r;
}
/** Approve → Deduct Remaining Days and Notify Approval (+ Leave_Register) */
function approveLeave(m, id) {
  if (!isManager(m)) throw new LeaveError('เฉพาะผู้จัดการเท่านั้น');
  const r = lockPending(id);
  const e1 = emp(r.employee_id);
  const before = e1.remaining_leave_days;
  if (before < r.leave_days) throw new LeaveError('วันลาคงเหลือของพนักงานไม่พอแล้ว');
  e1.remaining_leave_days -= r.leave_days;
  Object.assign(r, { approved: 1, status: 'approved', reject_reason: null });
  const d = nowDate();
  const payroll = (d.getFullYear() * 100 + d.getMonth() + 1) * 10000 + r.employee_id;
  db.leave_register.push({ register_id: nextId('leave_register'), request_id: id, register_date: today(), payroll_code: payroll });
  save();
  return { before, after: e1.remaining_leave_days, payroll };
}
/** Reject → Notify Rejection */
function rejectLeave(m, id, reason) {
  if (!isManager(m)) throw new LeaveError('เฉพาะผู้จัดการเท่านั้น');
  reason = String(reason || '').trim();
  if (!reason) throw new LeaveError('กรุณาใส่เหตุผลที่ไม่อนุมัติ');
  const r = lockPending(id);
  Object.assign(r, { approved: 0, status: 'rejected', reject_reason: reason.slice(0, 255) });
  save();
}
const leavePath = (r) => (r.status === 'approved' ? 'approved' : r.status === 'pending' ? 'pending' : r.approved === null ? 'auto_reject' : 'manager_reject');
const statusLabel = (r) => ({ approved: 'อนุมัติแล้ว', pending: 'รออนุมัติ', auto_reject: 'วันลาไม่พอ', manager_reject: 'ไม่อนุมัติ' }[leavePath(r)]);
const statusChip = (r) => `<span class="chip chip-${leavePath(r)}">${e(statusLabel(r))}</span>`;

/* =====================================================================
   BPMN สด (port of lib/bpmn.php)
   ===================================================================== */
function bpTask(id, cx, cy, label, kind = 'user', w = 124, h = 54) {
  const x = cx - w / 2, y = cy - h / 2, lines = label.split('\n'), ty = cy - (lines.length - 1) * 7.5 + 4.5;
  const ic = kind === 'service'
    ? `<g class="bp-ic" transform="translate(${x + 12} ${y + 12})"><circle r="4.2"/><circle r="1.6"/><path d="M0-6.5v2.2M0 4.3v2.2M-6.5 0h2.2M4.3 0h2.2M-4.6-4.6l1.6 1.6M3 3l1.6 1.6M-4.6 4.6l1.6-1.6M3-3l1.6-1.6"/></g>`
    : `<g class="bp-ic" transform="translate(${x + 12} ${y + 13})"><circle cy="-2.5" r="2.6"/><path d="M-4.5 5c.6-3 2.3-4.4 4.5-4.4S3.9 2 4.5 5"/></g>`;
  return `<g class="bp-node bp-task" data-id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>${ic}${lines.map((l, i) => `<text x="${cx}" y="${ty + i * 15}" text-anchor="middle">${e(l)}</text>`).join('')}</g>`;
}
const bpGateway = (id, cx, cy) => `<g class="bp-node bp-gw" data-id="${id}"><path d="M${cx} ${cy - 20}l20 20l-20 20l-20 -20z"/><path class="bp-mark" d="M${cx - 5} ${cy - 5}l10 10M${cx + 5} ${cy - 5}l-10 10"/></g>`;
const bpEvent = (id, cx, cy, end, tone = '') => `<g class="bp-node ${end ? 'bp-end' : 'bp-start'} ${tone}" data-id="${id}"><circle cx="${cx}" cy="${cy}" r="16"/></g>`;
const bpFlow = (id, pts, label = '', at = null) => `<g class="bp-flow" data-id="${id}"><path d="M${pts.map((p) => p.join(' ')).join(' L')}" marker-end="url(#ga-arrow)"/>${label ? `<text class="bp-flow-label" x="${(at || pts[0])[0]}" y="${(at || pts[0])[1]}">${e(label)}</text>` : ''}</g>`;
function bpmnLeave(path) {
  const W = 1080;
  let lanes = '', y = 0;
  [['พนักงาน', 140], ['ระบบ', 200], ['ผู้จัดการ', 140]].forEach(([n, h], i) => {
    lanes += `<rect class="bp-lane bp-lane-${i}" x="0" y="${y}" width="${W}" height="${h}"/><rect class="bp-lane-head bp-lane-head-${i}" x="0" y="${y}" width="40" height="${h}"/><text class="bp-lane-label" transform="translate(25 ${y + h / 2}) rotate(-90)" text-anchor="middle">${n}</text>`;
    y += h;
  });
  const endTone = path === 'approved' ? 'tone-ok' : ['auto_reject', 'manager_reject'].includes(path) ? 'tone-bad' : '';
  const flows = bpFlow('f1', [[126, 70], [199, 70]]) + bpFlow('f2', [[255, 97], [255, 198]]) + bpFlow('f3', [[317, 225], [390, 225]])
    + bpFlow('f_rej1', [[430, 225], [560, 225]], 'ไม่พอ', [442, 216]) + bpFlow('f_fwd', [[410, 245], [410, 383]], 'ส่งต่ออนุมัติ', [418, 318])
    + bpFlow('f_rev', [[472, 410], [600, 410]]) + bpFlow('f_rej2', [[620, 390], [620, 252]], 'ไม่อนุมัติ', [628, 330])
    + bpFlow('f_appr', [[640, 410], [830, 410], [830, 317]], 'อนุมัติ', [656, 401]) + bpFlow('f_end1', [[682, 225], [994, 225]])
    + bpFlow('f_end2', [[892, 290], [1010, 290], [1010, 241]]);
  const nodes = bpEvent('start', 110, 70, false) + bpTask('submit', 255, 70, 'ส่งคำขอลา') + bpTask('check', 255, 225, 'เช็กวันลา\nคงเหลือ', 'service')
    + bpGateway('gw1', 410, 225) + bpTask('notify', 620, 225, 'แจ้งผลไม่อนุมัติ', 'service') + bpTask('review', 410, 410, 'อนุมัติ /\nไม่อนุมัติ')
    + bpGateway('gw2', 620, 410) + bpTask('deduct', 830, 290, 'หักวันลาคงเหลือ\nและแจ้งอนุมัติ', 'service') + bpEvent('end', 1010, 225, true, endTone);
  const common = ['start', 'f1', 'submit', 'f2', 'check', 'f3', 'gw1'], mgr = ['f_fwd', 'review', 'f_rev', 'gw2'];
  const done = { auto_reject: [...common, 'f_rej1', 'notify', 'f_end1', 'end'], pending: [...common, 'f_fwd'],
    manager_reject: [...common, ...mgr, 'f_rej2', 'notify', 'f_end1', 'end'], approved: [...common, ...mgr, 'f_appr', 'deduct', 'f_end2', 'end'] }[path] || [];
  const cur = path === 'pending' ? ['review'] : [];
  const body = (flows + nodes).replace(/data-id="([a-z0-9_]+)"/g, (m, id) => m + (cur.includes(id) ? ' data-state="current"' : done.includes(id) ? ' data-state="done"' : ''));
  return `<svg class="bpmn" viewBox="0 0 ${W} 480" role="img" aria-label="แผนผัง BPMN ของกระบวนการขอลา"><defs><marker id="ga-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${lanes}${body}</svg>`;
}

/* =====================================================================
   Widgets (port of lib/widgets.php)
   ===================================================================== */
function leaveRing(remaining, total, from = null, pending = 0, size = 'lg') {
  total = Math.max(1, total);
  const r = 74, c = 2 * Math.PI * r, ratio = (v) => Math.max(0, Math.min(1, v / total));
  const start = from ?? remaining;
  const pendLen = c * ratio(Math.min(pending, remaining)), pendStart = c * ratio(remaining - Math.min(pending, remaining));
  return `<div class="ring ring-${size}" data-from="${start}" data-to="${remaining}" data-total="${total}" data-pending="${pending}"><svg viewBox="0 0 180 180" aria-hidden="true"><defs><linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB347"/><stop offset=".55" stop-color="#FF7A59"/><stop offset="1" stop-color="#0E8A9A"/></linearGradient></defs>`
    + `<circle class="ring-track" cx="90" cy="90" r="${r}"/><circle class="ring-bar" cx="90" cy="90" r="${r}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - ratio(start))).toFixed(2)}"/>`
    + (pending > 0 ? `<circle class="ring-pend" cx="90" cy="90" r="${r}" stroke-dasharray="${pendLen.toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="-${pendStart.toFixed(2)}"/>` : '')
    + `</svg><div class="ring-center"><b class="ring-num">${start}</b><span>วันคงเหลือ</span></div></div>`;
}
function barcode(seed, bars = 34) {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  let x = 0, out = '';
  for (let i = 0; i < bars; i++) { const w = 1 + ((h >> (i % 28)) & 3); if (i % 2 === 0) out += `<rect x="${x}" y="0" width="${w}" height="38"/>`; x += w + 1; h = (Math.imul(h, 1103515245) + 12345) & 0x7fffffff; }
  return `<svg class="barcode" viewBox="0 0 ${x} 38" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
}
function boardingPass(r, link = true, slam = false) {
  const path = leavePath(r), code = leaveCode(r.request_id), s = parse(r.start_date), t = parse(r.end_date);
  const stampTxt = { approved: ['st-ok', 'อนุมัติ'], manager_reject: ['st-bad', 'ไม่อนุมัติ'], auto_reject: ['st-bad', 'วันลาไม่พอ'] }[path];
  const tag = link ? `a href="#/leave/${r.request_id}"` : 'div';
  return `<${tag} class="pass pass-${path}"><div class="pass-main">
  <div class="pass-top"><span class="airline">${icon('plane', 15)} GETAWAY · ใบลาพักร้อน</span>${statusChip(r)}</div>
  <div class="route"><div class="port"><small>ออกเดินทาง</small><b>${s.getDate()}</b><span>${TH_M[s.getMonth() + 1]} · ${TH_D[s.getDay()]}</span></div>
  <div class="flight"><span class="flight-line"></span><span class="flight-plane">${icon('plane', 18)}</span><small>${r.leave_days} วันทำงาน</small></div>
  <div class="port"><small>วันสุดท้าย</small><b>${t.getDate()}</b><span>${TH_M[t.getMonth() + 1]} · ${TH_D[t.getDay()]}</span></div></div>
  <div class="pass-meta"><div><small>ผู้เดินทาง</small><span>${e(fullName(r))}</span></div><div><small>ตำแหน่ง</small><span>${e(r.position)}</span></div><div><small>ปี</small><span>${s.getFullYear() + 543}</span></div></div>
</div><div class="pass-stub"><small>เลขที่ใบลา</small><b class="mono">${code}</b><span class="stub-days">${r.leave_days}<small>วัน</small></span>${barcode(code)}</div>
${stampTxt ? `<div class="pass-stamp ${stampTxt[0]}${slam ? ' slam' : ''}">${stampTxt[1]}<small>${code}</small></div>` : ''}</${link ? 'a' : 'div'}>`;
}
const COLORS = ['#0E8A9A', '#FF7A59', '#E2A400', '#6C5CE7', '#2E9E6A', '#D6336C', '#1971C2'];
const personColor = (id) => COLORS[id % COLORS.length];
function teamCalendar(ym, focus = null, nav = true) {
  const first = parse(ym + '-01');
  const gs = ymd(new Date(first.getFullYear(), first.getMonth(), 1 - ((first.getDay() + 6) % 7)));
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
  const ge = ymd(new Date(last.getFullYear(), last.getMonth(), last.getDate() + (7 - (((last.getDay() + 6) % 7) + 1))));
  const ls = leaves((r) => ['approved', 'pending'].includes(r.status) && r.start_date <= ge && r.end_date >= gs).sort((a, b) => a.start_date.localeCompare(b.start_date));
  const prev = ymd(new Date(first.getFullYear(), first.getMonth() - 1, 1)).slice(0, 7), next = ymd(new Date(first.getFullYear(), first.getMonth() + 1, 1)).slice(0, 7);
  const people = new Map();
  let cells = '';
  for (let d = gs; d <= ge; d = addDays(d, 1)) {
    const we = isWeekend(d), out = d.slice(0, 7) !== ym, inF = focus && d >= focus.start_date && d <= focus.end_date;
    let chips = '';
    if (!we) for (const l of ls) if (d >= l.start_date && d <= l.end_date) { people.set(l.employee_id, l.employee_name); chips += `<span class="tc-chip ${l.status === 'pending' ? 'pend' : ''}" style="--c:${personColor(l.employee_id)}" title="${e(l.employee_name)}${l.status === 'pending' ? ' (รออนุมัติ)' : ''}">${e(l.employee_name)}</span>`; }
    cells += `<div class="tc-day ${we ? 'we' : ''} ${out ? 'out' : ''} ${d === today() ? 'today' : ''} ${inF ? 'focus' : ''}"><span class="tc-num">${parse(d).getDate()}</span>${chips}</div>`;
  }
  return `<div class="team-cal"><div class="tc-head">${nav ? `<a class="ghost-btn" href="#/team?m=${prev}" aria-label="เดือนก่อน">${icon('left')}</a>` : ''}<h3>${TH_MF[first.getMonth() + 1]} ${first.getFullYear() + 543}</h3>${nav ? `<a class="ghost-btn" href="#/team?m=${next}" aria-label="เดือนถัดไป">${icon('right')}</a>` : ''}</div>
<div class="tc-grid">${['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'].map((n) => `<div class="tc-dow">${n}</div>`).join('')}${cells}</div>
<div class="tc-legend">${[...people].map(([id, n]) => `<span><i style="--c:${personColor(id)}"></i>${e(n)}</span>`).join('')}<span class="muted"><i class="pend-i"></i>ลายทาง = รออนุมัติ</span>${focus ? '<span class="muted"><i class="focus-i"></i>ช่วงที่กำลังพิจารณา</span>' : ''}</div></div>`;
}

/* =====================================================================
   Layout + pages
   ===================================================================== */
let flashes = [];
const flash = (type, message) => flashes.push({ type, message });
function layout(title, kicker, content, route) {
  const u = me(), mgr = isManager(u);
  const nav = mgr ? [['#/', 'หน้าแรก', 'home'], ['#/approvals', 'รออนุมัติ', 'stamp'], ['#/team', 'ปฏิทินทีม', 'users']]
    : [['#/', 'หน้าแรก', 'home'], ['#/request', 'ขอลา', 'plane'], ['#/my', 'ใบลาของฉัน', 'ticket'], ['#/team', 'ปฏิทินทีม', 'users']];
  const pend = mgr ? db.leave_request.filter((r) => r.status === 'pending').length : 0;
  const fl = flashes.map((f) => `<div class="flash flash-${f.type}">${e(f.message)}</div>`).join(''); flashes = [];
  document.body.className = mgr ? 'is-manager' : 'is-staff';
  return `<header class="top"><div class="top-inner"><a class="brand" href="#/">${brand()}</a>
<nav class="nav">${nav.map(([h, l, ic]) => `<a href="${h}" class="${route === h ? 'on' : ''}">${icon(ic, 17)}<span>${l}</span>${h === '#/approvals' && pend ? `<b class="dot-count">${pend}</b>` : ''}</a>`).join('')}</nav>
<div class="who"><span class="who-avatar">${e(u.employee_name[0])}</span><span class="who-text"><strong>${e(fullName(u))}</strong><small>${mgr ? 'ผู้จัดการ' : e(u.position)}</small></span><button class="ghost-btn" data-act="logout" title="สลับผู้ใช้" aria-label="สลับผู้ใช้">${icon('switch', 17)}</button></div></div>
<svg class="waves" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c120-20 240-20 360 0s240 20 360 0 240-20 360 0 240 20 360 0v30H0Z"/></svg></header>
<main class="page"><div class="page-head">${kicker ? `<p class="kicker">${e(kicker)}</p>` : ''}<h1>${e(title)}</h1></div>${fl}${content}</main>
<footer class="foot">${icon('palm', 16)} Getaway · Vacation Leave Request · DSI 111 Lab</footer>`;
}
const message = (title, text, ic = 'sun') => layout(title, null, `<section class="card empty"><span class="empty-ic">${icon(ic, 28)}</span><h2>${e(title)}</h2><p>${e(text)}</p><a class="btn" href="#/">กลับหน้าแรก</a></section>`);

function pageLogin() {
  document.body.className = 'login-body';
  const demos = [['staff1', 'ภูมิ ทะเลใส', 'พนักงาน', 'user'], ['staff2', 'ดาว ฟ้าคราม', 'พนักงาน · ลองลาเกินสิทธิ์', 'user'], ['manager1', 'สมหญิง ใจงาม', 'ผู้จัดการ · อนุมัติใบลา', 'stamp']];
  return `<div class="sky"><div class="sun-disc"></div><svg class="sea" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true"><path class="sea-1" d="M0 80c160-40 320-40 480 0s320 40 480 0 320-40 480 0v140H0Z"/><path class="sea-2" d="M0 120c180-30 360-30 540 0s360 30 540 0 240-20 360-10v110H0Z"/><path class="sand" d="M0 170c240-25 480-25 720-5s480 20 720-5v60H0Z"/></svg></div>
<main class="login-wrap"><section class="login-ticket"><div class="lt-main"><a class="brand brand-lg" href="#/">${brand()}</a><p class="lt-sub">ลาพักร้อนง่ายเหมือนจองตั๋วเที่ยว</p>
<p class="muted" style="margin:0">ระบบขอลาพักร้อนตามกระบวนการ BPMN: พนักงานลากเลือกวันบนปฏิทิน ระบบเช็กวันลาคงเหลือ แล้วส่งให้ผู้จัดการอนุมัติ</p>
<p class="demo-note">เวอร์ชันเดโม: ทำงานในเบราว์เซอร์ ข้อมูลอยู่ในเครื่องคุณ · ตัวจริงเป็น PHP + MySQL</p></div>
<div class="lt-stub"><p class="lt-stub-title">${icon('ticket', 16)} เช็กอินแบบเดโม</p>${demos.map(([u, n, d, ic]) => `<button class="demo-pass" data-act="login" data-user="${u}" value="${u}"><span class="dp-ic">${icon(ic, 17)}</span><span class="dp-txt"><strong>${n}</strong><small>${d}</small></span><span class="dp-go">${icon('arrow', 16)}</span></button>`).join('')}</div></section>
<p class="login-foot">DSI 111 Lab · Vacation Leave Request</p></main>`;
}

function pageHome() {
  const u = me();
  if (isManager(u)) {
    const pending = leaves((r) => r.status === 'pending').sort((a, b) => a.start_date.localeCompare(b.start_date)).slice(0, 6);
    const thisMonth = db.leave_register.filter((g) => g.register_date.slice(0, 7) === today().slice(0, 7)).length;
    const away = leaves((r) => r.status === 'approved' && r.start_date <= today() && r.end_date >= today() && !isWeekend(today()));
    return layout(`สวัสดี คุณ${u.employee_name}`, `ผู้จัดการ · ${thDate(today(), true)}`, `
<section class="stats"><div class="stat stat-sea"><small>ใบลารออนุมัติ</small><b>${db.leave_request.filter((r) => r.status === 'pending').length}</b><span>ใบ</span></div>
<div class="stat stat-sun"><small>อนุมัติเดือนนี้</small><b>${thisMonth}</b><span>ใบ</span></div>
<div class="stat stat-coral"><small>ลาอยู่วันนี้</small><b>${away.length}</b><span>${away.length ? e(away.map((a) => a.employee_name).join(', ')) : 'ทุกคนอยู่ครบ'}</span></div></section>
<section class="split"><div><div class="sec-head"><h2>ใบลาที่รอคุณ</h2><a href="#/approvals">ดูทั้งหมด</a></div>
${pending.length ? pending.map((r) => boardingPass(r)).join('') : `<div class="card empty small"><span class="empty-ic">${icon('sun', 26)}</span><p>ไม่มีใบลาค้าง พักผ่อนได้</p></div>`}</div>
<div class="card">${teamCalendar(today().slice(0, 7), null, false)}</div></section>`, '#/');
  }
  const id = u.employee_id, used = usedDaysThisYear(id), pd = pendingDays(id), rem = u.remaining_leave_days, avail = Math.max(0, rem - pd);
  const mine = leaves((r) => r.employee_id === id).sort((a, b) => b.request_id - a.request_id).slice(0, 4);
  const next = leaves((r) => r.employee_id === id && r.status === 'approved' && r.end_date >= today()).sort((a, b) => a.start_date.localeCompare(b.start_date))[0];
  return layout(`สวัสดี คุณ${u.employee_name}`, `${thDate(today(), true)} · ${u.position}`, `
<section class="hero-row"><div class="card ring-card">${leaveRing(rem, rem + used, null, pd)}
<ul class="ring-legend"><li><i class="lg-left"></i>คงเหลือ <b>${rem}</b> วัน</li>${pd ? `<li><i class="lg-pend"></i>รออนุมัติ <b>${pd}</b> วัน</li>` : ''}<li><i class="lg-used"></i>ใช้ไปปีนี้ <b>${used}</b> วัน</li></ul></div>
<div class="card plan-card"><p class="kicker">${icon('palm', 15)} วางแผนพักผ่อน</p><h2>${avail > 0 ? `ยังเหลือวันลาให้ไปเที่ยวอีก ${avail} วัน` : 'วันลาพักร้อนหมดแล้วปีนี้'}</h2>
<p class="muted">${next ? `ทริปถัดไป: ${e(thRange(next.start_date, next.end_date))} (${next.leave_days} วัน)` : 'ลากเลือกช่วงวันบนปฏิทิน ระบบจะเช็กวันลาคงเหลือให้ทันที'}</p>
<a class="btn btn-coral" href="#/request">${icon('plane', 17)}ขอลาพักร้อน</a></div></section>
<div class="sec-head"><h2>ใบลาล่าสุด</h2><a href="#/my">ดูทั้งหมด</a></div>
${mine.length ? `<div class="pass-list">${mine.map((r) => boardingPass(r)).join('')}</div>` : `<div class="card empty small"><span class="empty-ic">${icon('ticket', 26)}</span><p>ยังไม่มีใบลา เริ่มวางแผนทริปแรกได้เลย</p></div>`}`, '#/');
}

function pageRequest() {
  const u = me(), id = u.employee_id, rem = u.remaining_leave_days, pd = pendingDays(id), used = usedDaysThisYear(id);
  const taken = db.leave_request.filter((r) => r.employee_id === id && ['pending', 'approved'].includes(r.status) && r.end_date >= today()).map((r) => ({ s: r.start_date, e: r.end_date, st: r.status }));
  const data = { today: today(), remaining: rem, pending: pd, taken, maxRange: MAX_RANGE_DAYS };
  return layout('วางแผนวันลาพักร้อน', 'ลากเมาส์คลุมช่วงวันบนปฏิทิน', `
<form class="plan" data-form="leave"><input type="hidden" name="start_date" id="start_date"><input type="hidden" name="end_date" id="end_date">
<section class="card cal-wrap" id="cal" data-cal='${e(JSON.stringify(data))}'>
  <div class="cal-nav"><button type="button" class="ghost-btn" data-move="-1" aria-label="เดือนก่อน">${icon('left')}</button><span class="cal-hint">${icon('calendar', 16)} กดค้างแล้วลาก หรือคลิกวันแรกแล้วคลิกวันสุดท้าย</span><button type="button" class="ghost-btn" data-move="1" aria-label="เดือนถัดไป">${icon('right')}</button></div>
  <div class="cal-months" id="cal-months"></div>
  <div class="cal-legend"><span><i style="background:var(--sea)"></i>ช่วงที่เลือก</span><span><i style="background:repeating-linear-gradient(135deg,var(--sea-lt) 0 3px,#fff 3px 6px)"></i>เสาร์–อาทิตย์ (ไม่นับวันลา)</span><span><i style="background:var(--palm-lt)"></i>ลาที่อนุมัติแล้ว</span><span><i style="background:repeating-linear-gradient(135deg,var(--sand-2) 0 3px,transparent 3px 6px)"></i>รออนุมัติ</span></div>
</section>
<aside class="card summary">${leaveRing(rem, rem + used, null, pd, 'sm')}
  <dl class="sum-rows"><div><dt>ช่วงวันที่</dt><dd id="sum-range">ยังไม่ได้เลือก</dd></div><div><dt>วันลา (จ.–ศ.)</dt><dd id="sum-days">0 วัน</dd></div>
  <div><dt>ใช้ได้ตอนนี้</dt><dd>${Math.max(0, rem - pd)} วัน${pd ? ` <span class="muted">(รออนุมัติ ${pd})</span>` : ''}</dd></div><div><dt>คงเหลือหลังลา</dt><dd id="sum-after">–</dd></div></dl>
  <p class="sum-warn" id="sum-warn"></p><button class="btn btn-coral btn-block" id="submit" disabled>${icon('plane', 17)}ส่งใบลา</button>
  <p class="muted" style="margin:0;font-size:13px">ถ้าวันลาไม่พอ ระบบจะปฏิเสธทันทีตามขั้น "เช็กวันลาคงเหลือ" ใน BPMN</p></aside></form>`, '#/request');
}

function pageMy() {
  const all = leaves((r) => r.employee_id === me().employee_id).sort((a, b) => b.start_date.localeCompare(a.start_date) || b.request_id - a.request_id);
  return layout('ใบลาของฉัน', `ทุกทริปที่เคยขอ · ${all.length} ใบ`, all.length ? `<div class="pass-list">${all.map((r) => boardingPass(r)).join('')}</div>`
    : `<div class="card empty"><span class="empty-ic">${icon('ticket', 28)}</span><h2>ยังไม่มีใบลา</h2><a class="btn btn-coral" href="#/request">${icon('plane', 17)}ขอลาพักร้อน</a></div>`, '#/my');
}

function pageApprovals() {
  const pending = leaves((r) => r.status === 'pending').sort((a, b) => a.start_date.localeCompare(b.start_date));
  const decided = leaves((r) => r.status !== 'pending' && r.approved !== null).sort((a, b) => b.request_id - a.request_id).slice(0, 6);
  return layout('รออนุมัติ', 'เรียงตามวันที่เริ่มลา · คลิกใบลาเพื่อดูปฏิทินทีมและพิจารณา', (pending.length ? `<div class="pass-list">${pending.map((r) => boardingPass(r)).join('')}</div>`
    : `<div class="card empty"><span class="empty-ic">${icon('sun', 28)}</span><h2>ไม่มีใบลารออนุมัติ</h2><p>ใบลาที่ผ่านการเช็กวันลาคงเหลือจะมาที่นี่</p></div>`)
    + (decided.length ? `<div class="sec-head"><h2>พิจารณาล่าสุด</h2></div><div class="pass-list">${decided.map((r) => boardingPass(r)).join('')}</div>` : ''), '#/approvals');
}

function pageLeave(id, just) {
  const u = me(), mgr = isManager(u);
  const raw = db.leave_request.find((x) => x.request_id === id);
  if (!raw || (!mgr && raw.employee_id !== u.employee_id)) return message('ไม่พบใบลานี้', 'ใบลาอาจไม่มีอยู่ หรือคุณไม่มีสิทธิ์ดู', 'ticket');
  const r = withEmp(raw), path = leavePath(r), reg = db.leave_register.find((g) => g.request_id === id);
  const owner = emp(r.employee_id), rem = owner.remaining_leave_days, used = usedDaysThisYear(owner.employee_id);
  const ringFrom = just === 'approved' && path === 'approved' ? rem + r.leave_days : null;
  return layout(`${leaveCode(id)} · ${thRange(r.start_date, r.end_date)}`, mgr ? `ใบลาของคุณ${r.employee_name}` : 'ใบลาของฉัน', `
<section class="detail"><div style="display:flex;flex-direction:column;gap:20px">${boardingPass(r, false, Boolean(just) && path !== 'pending')}
<div class="card bpmn-card"><h2>${icon('flow', 18)} เส้นทางใน BPMN</h2><div class="bp-legend"><span><i class="lg-done"></i>เดินผ่านแล้ว</span>${path === 'pending' ? '<span><i class="lg-cur"></i>กำลังรอ</span>' : ''}<span><i></i>ไม่ได้ผ่าน</span></div><div class="bpmn-scroll">${bpmnLeave(path)}</div></div>
${mgr ? `<div class="card">${teamCalendar(r.start_date.slice(0, 7), r, false)}</div>` : ''}</div>
<aside class="detail-side">${mgr && path === 'pending' ? `<form class="card decide" data-form="decide" data-id="${id}"><h2 style="font-size:19px">พิจารณาใบลา</h2>
<p class="muted" style="margin:0;font-size:14px">คุณ${e(r.employee_name)} เหลือ ${rem} วัน · ขอ ${r.leave_days} วัน</p>
<button class="btn btn-palm" name="action" value="approve">${icon('check', 17)}อนุมัติ</button>
<label class="field"><span>เหตุผลถ้าไม่อนุมัติ</span><textarea class="input" name="reject_reason" maxlength="255" placeholder="เช่น ช่วงนั้นมีงานส่งลูกค้า ขอเลื่อนเป็นสัปดาห์ถัดไป"></textarea></label>
<button class="btn btn-red" name="action" value="reject">${icon('x', 17)}ไม่อนุมัติ</button></form>` : ''}
<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:10px">${leaveRing(rem, rem + used, ringFrom, pendingDays(owner.employee_id), 'sm')}<p class="muted" style="margin:0;font-size:14px">วันลาคงเหลือของคุณ${e(r.employee_name)}</p></div>
<div class="card"><dl class="facts"><dt>เลขที่</dt><dd class="mono">${leaveCode(id)}</dd><dt>สถานะ</dt><dd>${statusChip(r)}</dd><dt>วันที่</dt><dd>${e(thDate(r.start_date, true))} – ${e(thDate(r.end_date, true))}</dd><dt>วันลา</dt><dd>${r.leave_days} วันทำงาน</dd>
${reg ? `<dt>บันทึกเมื่อ</dt><dd>${e(thDate(reg.register_date))}</dd><dt>Payroll</dt><dd class="mono">${reg.payroll_code}</dd>` : ''}</dl>
${r.reject_reason ? `<p class="reason" style="margin:14px 0 0">${e(r.reject_reason)}</p>` : ''}</div></aside></section>`, '');
}

function pageTeam(m) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m || '')) m = today().slice(0, 7);
  return layout('ปฏิทินทีม', 'ใครไปพักร้อนวันไหน · สีทึบ = อนุมัติแล้ว · ลายทาง = รออนุมัติ', `<section class="card">${teamCalendar(m)}</section>`, '#/team');
}

/* =====================================================================
   Router + interactions
   ===================================================================== */
function render() {
  const [path, q] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(q || '');
  const u = me();
  let html, m;
  if (!u) html = pageLogin();
  else if (path === '/request') html = isManager(u) ? message('หน้านี้สำหรับพนักงาน', 'ผู้จัดการพิจารณาใบลาได้ที่หน้า "รออนุมัติ"', 'lock') : pageRequest();
  else if (path === '/my') html = isManager(u) ? message('หน้านี้สำหรับพนักงาน', 'ผู้จัดการพิจารณาใบลาได้ที่หน้า "รออนุมัติ"', 'lock') : pageMy();
  else if (path === '/approvals') html = isManager(u) ? pageApprovals() : message('หน้านี้สำหรับผู้จัดการ', 'คุณเข้าสู่ระบบเป็นพนักงาน จึงเปิดหน้านี้ไม่ได้', 'lock');
  else if (path === '/team') html = pageTeam(params.get('m'));
  else if ((m = path.match(/^\/leave\/(\d+)$/))) html = pageLeave(Number(m[1]), params.get('just'));
  else html = pageHome();
  $app.innerHTML = html + (new URLSearchParams(location.search).has('shot') ? '' : `<div class="demo-pill"><span><b>Demo</b> · ข้อมูลเก็บในเบราว์เซอร์นี้</span><button data-act="reset">รีเซ็ตข้อมูล</button></div>`);
  scrollTo(0, 0);
  afterRender();
}
const go = (h) => { if (location.hash === h) render(); else location.hash = h; };

const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
function setRing(ring, value, animate = true) {
  const bar = ring.querySelector('.ring-bar'), num = ring.querySelector('.ring-num');
  const c = 2 * Math.PI * 74, ratio = Math.max(0, Math.min(1, value / Math.max(1, Number(ring.dataset.total))));
  bar.style.strokeDashoffset = String(c * (1 - ratio));
  const from = Number(num.textContent) || 0;
  if (!animate || REDUCE || from === value) { num.textContent = value; return; }
  const t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / 1100); num.textContent = Math.round(from + (value - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

function afterRender() {
  for (const ring of document.querySelectorAll('.ring')) {
    if (Number(ring.dataset.from) !== Number(ring.dataset.to)) { ring.classList.add('drop'); setTimeout(() => setRing(ring, Number(ring.dataset.to)), 700); }
  }
  const root = document.getElementById('cal');
  if (!root) return;
  // ---------- ปฏิทินลากเลือกวัน (port of assets/getaway.js) ----------
  const data = JSON.parse(root.dataset.cal);
  const monthsEl = document.getElementById('cal-months'), inS = document.getElementById('start_date'), inE = document.getElementById('end_date');
  const submit = document.getElementById('submit'), ring = document.querySelector('.summary .ring'), available = data.remaining - data.pending;
  const taken = new Map(); for (const t of data.taken) for (let d = t.s; d <= t.e; d = addDays(d, 1)) taken.set(d, t.st);
  let view = parse(data.today); view.setDate(1);
  let sel = null, anchor = null, dragging = false, waitingEnd = null;
  const order = (a, b) => (a <= b ? { s: a, e: b } : { s: b, e: a });
  const selectable = (d) => d >= data.today && !taken.has(d);
  const thShort = (s) => thDate(s);
  function draw() {
    monthsEl.innerHTML = '';
    for (let k = 0; k < 2; k++) {
      const first = new Date(view.getFullYear(), view.getMonth() + k, 1);
      let g = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'].map((n, i) => `<div class="cal-dow ${i >= 5 ? 'we' : ''}">${n}</div>`).join('');
      g += '<div class="cal-day blank"></div>'.repeat((first.getDay() + 6) % 7);
      const n = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      for (let d = 1; d <= n; d++) {
        const s = ymd(new Date(first.getFullYear(), first.getMonth(), d)), c = ['cal-day'];
        if (isWeekend(s)) c.push('we'); if (s < data.today) c.push('past'); if (s === data.today) c.push('today');
        if (taken.has(s)) c.push('taken', taken.get(s) === 'approved' ? 'ok' : 'pend');
        if (sel && s >= sel.s && s <= sel.e) c.push('in'); if (sel && (s === sel.s || s === sel.e)) c.push('edge');
        g += `<div class="${c.join(' ')}" data-d="${s}" role="button" aria-label="${thShort(s)}">${d}</div>`;
      }
      monthsEl.insertAdjacentHTML('beforeend', `<div class="cal-month"><h3>${TH_MF[first.getMonth() + 1]} ${first.getFullYear() + 543}</h3><div class="cal-grid">${g}</div></div>`);
    }
  }
  function summarize() {
    const range = document.getElementById('sum-range'), days = document.getElementById('sum-days'), after = document.getElementById('sum-after'), warn = document.getElementById('sum-warn');
    let msg = '', block = !sel;
    if (!sel) { range.textContent = 'ยังไม่ได้เลือก'; days.textContent = '0 วัน'; after.textContent = '–'; inS.value = inE.value = ''; setRing(ring, data.remaining, false); }
    else {
      const n = countWorkdays(sel.s, sel.e), span = (parse(sel.e) - parse(sel.s)) / 864e5 + 1;
      range.textContent = sel.s === sel.e ? thShort(sel.s) : `${thShort(sel.s)} – ${thShort(sel.e)}`;
      days.textContent = `${n} วัน`; after.textContent = `${data.remaining - n} วัน`; inS.value = sel.s; inE.value = sel.e;
      let overlap = false; for (let d = sel.s; d <= sel.e; d = addDays(d, 1)) if (taken.has(d)) overlap = true;
      if (overlap) { msg = 'ช่วงนี้ทับกับใบลาที่ส่งไปแล้ว'; block = true; }
      else if (n === 0) { msg = 'เลือกแต่เสาร์–อาทิตย์ ไม่ต้องใช้วันลา'; block = true; }
      else if (span > data.maxRange) { msg = `ลาได้ครั้งละไม่เกิน ${data.maxRange} วันตามปฏิทิน`; block = true; }
      else if (n > available) msg = `วันลาไม่พอ (ขอ ${n} / ใช้ได้ ${Math.max(0, available)}) — ถ้าส่ง ระบบจะปฏิเสธอัตโนมัติ`;
      after.style.color = data.remaining - n < 0 || n > available ? 'var(--red)' : '';
      setRing(ring, Math.max(0, data.remaining - n));
    }
    warn.textContent = msg; warn.classList.toggle('show', msg !== ''); submit.disabled = block;
  }
  monthsEl.addEventListener('pointerdown', (ev) => {
    const el = ev.target.closest('.cal-day[data-d]'); if (!el || !selectable(el.dataset.d)) return;
    ev.preventDefault();
    const d = el.dataset.d;
    if (waitingEnd && waitingEnd !== d) { sel = order(waitingEnd, d); waitingEnd = null; draw(); summarize(); return; }
    dragging = true; anchor = d; sel = { s: d, e: d }; draw(); summarize();
  });
  const onMove = (ev) => {
    if (!dragging || !document.body.contains(monthsEl)) return;
    const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.cal-day[data-d]');
    if (!el || el.dataset.d < data.today) return;
    const nx = order(anchor, el.dataset.d);
    if (!sel || nx.s !== sel.s || nx.e !== sel.e) { sel = nx; draw(); summarize(); }
  };
  const onUp = () => { if (!dragging) return; dragging = false; waitingEnd = sel && sel.s === sel.e ? sel.s : null; };
  document.addEventListener('pointermove', onMove);
  document.addEventListener('pointerup', onUp);
  window.addEventListener('hashchange', () => { document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerup', onUp); }, { once: true });
  root.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + Number(b.dataset.move), 1); draw(); }));
  draw(); summarize();
}

document.addEventListener('click', (ev) => {
  const a = ev.target.closest('[data-act]');
  if (!a) return;
  if (a.dataset.act === 'login') { db.session = db.employee.find((x) => x.username === a.dataset.user).employee_id; save(); go('#/'); }
  if (a.dataset.act === 'logout') { db.session = null; save(); go('#/'); }
  if (a.dataset.act === 'reset' && confirm('ล้างข้อมูลเดโมทั้งหมดแล้วเริ่มใหม่?')) { localStorage.removeItem(KEY); freshDb(); go('#/'); }
});
document.addEventListener('submit', (ev) => {
  const form = ev.target; ev.preventDefault();
  const fd = new FormData(form);
  try {
    if (form.dataset.form === 'leave') {
      const res = submitLeave(me(), String(fd.get('start_date')), String(fd.get('end_date')));
      if (res.status === 'pending') flash('sea', `${leaveCode(res.id)} ผ่านการเช็กวันลาคงเหลือแล้ว ส่งต่อให้ผู้จัดการพิจารณา`);
      else flash('bad', `${leaveCode(res.id)} — ${res.reason}`);
      go(`#/leave/${res.id}?just=1`);
    } else if (form.dataset.form === 'decide') {
      const id = Number(form.dataset.id);
      if (ev.submitter?.value === 'approve') {
        const res = approveLeave(me(), id);
        flash('ok', `${leaveCode(id)} อนุมัติแล้ว · หักวันลา ${res.before} → ${res.after} วัน · บันทึก payroll ${res.payroll}`);
        go(`#/leave/${id}?just=approved`);
      } else {
        rejectLeave(me(), id, String(fd.get('reject_reason') ?? ''));
        flash('bad', `${leaveCode(id)} ไม่อนุมัติ แจ้งพนักงานแล้ว`);
        go(`#/leave/${id}?just=1`);
      }
    }
  } catch (err) {
    if (!(err instanceof LeaveError)) throw err;
    flash('bad', err.message); render();
  }
});
window.addEventListener('hashchange', render);
load();
{ const as = new URLSearchParams(location.search).get('as'); const u = as && db.employee.find((x) => x.username === as); if (u) { db.session = u.employee_id; save(); } }
render();
