/**
 * Backend ôn tập QTTC trong DNTM – Google Apps Script gắn với Google Sheet.
 * Phiên bản v26.06 – có thêm Kiểm tra đầu giờ tuần 14 (xem KiemTra.gs, KT14Bank.gs). Cách dùng: xem README.md (Bước 3–4).
 */
const CLASSES = ['DHTM18A4HN', 'DHTM18A1CL', 'DHTM18A1HN', 'DHTM18A3HN', 'DHLQ17A2HN'];
const ADMIN = { name: 'Vũ Nguyễn Tuấn Hùng', msv: '1101200028102001', lop: 'GV_admin' };
// 1–14: tuần; 101/102: tổng hợp lý thuyết/tính toán; 2xx: ôn lý thuyết chương x; 3xx: ôn bài tập chương x
const WEEKS = [1, 2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 14, 101, 102, 201, 202, 203, 204, 205, 206, 302, 303, 304, 305, 306];
const CHAPTER_WEEKS = { 1: [1], 2: [2], 3: [3, 4], 4: [6, 7], 5: [8, 9, 10], 6: [12, 13, 14] };
const MAX_SAVES = 5;      // số lần lưu tối đa; lần lưu thứ 6 sẽ tự động nộp bài
const SESSION_SECONDS = 21600; // 6 giờ

/* Câu vẽ đồ thị MCC: đề đọc từ file mcc-data.js trên GitHub Pages */
const MCC_URL = 'https://vntuanhung.github.io/QTTC-DNTM-Uneti_VNTH_HKI_2627/mcc-data.js';
const MCC_WEEKS = [10, 305];   // đề có 1 câu vẽ đồ thị MCC: tuần 10 và Chương 5 – Bài tập
const MCC_POINTS = 5;

const HEAD = {
  SinhVien: ['MSV', 'HoTen', 'Lop', 'LanDauDangNhap', 'LanCuoiDangNhap'],
  CauHinh: ['Tuan', 'Mo', 'TuNgay', 'DenNgay', 'GhiChu'],
  BaiLam: ['MaLuot', 'MSV', 'HoTen', 'Lop', 'Tuan', 'BatDau', 'CapNhat', 'TrangThai', 'SoLanLuu', 'DanhSachCau', 'BaiLamNhap', 'Giay', 'Diem', 'SoCauDung', 'SoCau', 'NopLuc', 'ChiTiet'],
  DapAn: ['QID', 'Loai', 'DapAn', 'DonVi', 'SaiSoTuyetDoi', 'SaiSoTuongDoi', 'Diem', 'LoiGiai', 'Dang']
};

/* ---------- Chạy MỘT LẦN để chuẩn bị các sheet ---------- */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HEAD).forEach(function (n) {
    let sh = ss.getSheetByName(n);
    if (!sh) { sh = ss.insertSheet(n); sh.appendRow(HEAD[n]); sh.setFrozenRows(1); }
  });
  // MSV/Họ tên/Lớp luôn là văn bản (MSV 16 chữ số sẽ bị làm tròn nếu để dạng số)
  ['SinhVien', 'BaiLam'].forEach(function (n) {
    const sh = ss.getSheetByName(n);
    sh.getRange('A2:A5000').setNumberFormat('@');
    sh.getRange('B2:C5000').setNumberFormat('@');
  });
  ss.getSheetByName('SinhVien').getRange('D2:E5000').setNumberFormat('@');
  ss.getSheetByName('BaiLam').getRange('A2:A50000').setNumberFormat('@');
  ss.getSheetByName('BaiLam').getRange('F2:G50000').setNumberFormat('@');
  ss.getSheetByName('BaiLam').getRange('P2:P50000').setNumberFormat('@');
  const ch = ss.getSheetByName('CauHinh');
  ch.getRange('B2:D100').setNumberFormat('@');
  if (ch.getLastRow() < 2) WEEKS.forEach(function (w) { ch.appendRow([w, 'TRUE', '', '', '']); });
  SpreadsheetApp.flush();
  Logger.log('Đã chuẩn bị xong. Nhớ kiểm tra tab DapAn đã có dữ liệu (2.144 dòng).');
}

/* Tùy chọn: đặt mật khẩu giảng viên (khuyến nghị). Sửa chuỗi rồi chạy hàm này một lần. */
function setAdminKey() {
  const KEY = 'DOI-MAT-KHAU-O-DAY';
  PropertiesService.getScriptProperties().setProperty('ADMIN_KEY', KEY);
}

/* ---------- Web app ---------- */
function doGet() { return out_({ ok: true, msg: 'API ôn tập QTTC đang chạy', version: 'v26.06', kiemTra: true }); }

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    return out_(route_(req));
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function route_(req) {
  if (req.action === 'login') return login_(req);
  const u = session_(req.token);
  switch (req.action) {
    case 'config': return { ok: true, config: getConfig_() };
    case 'state': return state_(u);
    case 'start': return start_(u, req);
    case 'discard': return discard_(u, req);
    case 'save': return save_(u, req);
    case 'submit': return submit_(u, req);
    case 'leaderboard': return leaderboard_(u, req);
    case 'setConfig': return setConfig_(u, req);
    case 'ktInfo': return ktInfo_(u);
    case 'ktStart': return ktStart_(u, req);
    case 'ktSave': return ktSave_(u, req);
    case 'ktViolation': return ktViolation_(u, req);
    case 'ktSubmit': return ktSubmit_(u, req);
    case 'ktAdmin': return ktAdmin_(u, req);
    default: throw new Error('Hành động không hợp lệ');
  }
}

/* ---------- Tiện ích ---------- */
function sheet_(n) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(n);
  if (!sh) throw new Error('Thiếu sheet ' + n + ' – hãy chạy hàm setup()');
  return sh;
}
function rows_(n) {
  const v = sheet_(n).getDataRange().getValues();
  return v.slice(1);
}
function norm_(s) {
  return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim();
}
function str_(v) { return String(v == null ? '' : v).trim(); }
function toMs_(v) {
  if (v === '' || v == null) return null;
  if (v instanceof Date) return v.getTime();
  const t = Date.parse(String(v));
  return isNaN(t) ? null : t;
}
function iso_(v) { const t = toMs_(v); return t == null ? '' : new Date(t).toISOString(); }

/* ---------- Đăng nhập / phiên ---------- */
function login_(req) {
  const name = str_(req.name).replace(/\s+/g, ' ');
  const msv = str_(req.msv);
  const lop = str_(req.lop);
  if (!name || !msv || !lop) throw new Error('Vui lòng nhập đủ họ tên, mã sinh viên và lớp học phần');
  if (!/^[0-9A-Za-z]{4,30}$/.test(msv)) throw new Error('Mã sinh viên không hợp lệ');
  let admin = false;
  if (lop === ADMIN.lop) {
    if (msv !== ADMIN.msv || norm_(name) !== norm_(ADMIN.name)) throw new Error('Thông tin giảng viên không đúng');
    const key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
    if (key && str_(req.key) !== key) throw new Error('Sai mật khẩu giảng viên');
    admin = true;
  } else {
    if (CLASSES.indexOf(lop) < 0) throw new Error('Lớp học phần không hợp lệ');
    const sh = sheet_('SinhVien');
    const data = sh.getDataRange().getValues();
    const now = new Date().toISOString();
    let found = -1;
    for (let i = 1; i < data.length; i++) if (str_(data[i][0]) === msv) { found = i; break; }
    if (found < 0) {
      // Chỉ sinh viên có tên trong tab SinhVien mới được đăng nhập
      throw new Error('Mã sinh viên không có trong danh sách lớp. Hãy kiểm tra lại MSV hoặc liên hệ giảng viên.');
    } else {
      if (norm_(data[found][1]) !== norm_(name) || str_(data[found][2]) !== lop)
        throw new Error('Mã sinh viên này đã đăng ký với họ tên/lớp khác. Hãy nhập đúng thông tin hoặc liên hệ giảng viên.');
      sh.getRange(found + 1, 5).setValue(now);
    }
  }
  const token = Utilities.getUuid() + Utilities.getUuid();
  const user = { name: admin ? ADMIN.name : name, msv: msv, lop: lop, admin: admin };
  CacheService.getScriptCache().put('s_' + token, JSON.stringify(user), SESSION_SECONDS);
  return { ok: true, token: token, user: user, config: getConfig_(), classes: CLASSES, weeks: WEEKS };
}

function session_(token) {
  const s = token ? CacheService.getScriptCache().get('s_' + token) : null;
  if (!s) throw new Error('SESSION_EXPIRED');
  return JSON.parse(s);
}

/* ---------- Cấu hình mở/khóa tuần ---------- */
function getConfig_() {
  const map = {};
  rows_('CauHinh').forEach(function (r) {
    if (r[0] === '' || r[0] == null) return;
    map[Number(r[0])] = { week: Number(r[0]), open: String(r[1]).toUpperCase() !== 'FALSE', from: iso_(r[2]), to: iso_(r[3]), note: str_(r[4]) };
  });
  return WEEKS.map(function (w) { return map[w] || { week: w, open: true, from: '', to: '', note: '' }; });
}
function isOpen_(c, now) {
  if (!c.open) return false;
  if (c.from && now < Date.parse(c.from)) return false;
  if (c.to && now > Date.parse(c.to)) return false;
  return true;
}
function setConfig_(u, req) {
  if (!u.admin) throw new Error('Chỉ giảng viên được đổi cấu hình');
  const list = req.config || [];
  const sh = sheet_('CauHinh');
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    sh.getRange('A2:E100').clearContent();
    sh.getRange('B2:D100').setNumberFormat('@');
    const vals = list.filter(function (c) { return WEEKS.indexOf(Number(c.week)) >= 0; }).map(function (c) {
      return [Number(c.week), c.open ? 'TRUE' : 'FALSE', c.from ? new Date(c.from).toISOString() : '', c.to ? new Date(c.to).toISOString() : '', str_(c.note)];
    });
    if (vals.length) sh.getRange(2, 1, vals.length, 5).setValues(vals);
  } finally { lock.releaseLock(); }
  return { ok: true, config: getConfig_() };
}

/* ---------- Câu vẽ đồ thị MCC ---------- */
function mccBank_(force) {
  const cache = CacheService.getScriptCache();
  let txt = force ? null : cache.get('mcc_bank');
  if (!txt) {
    const res = UrlFetchApp.fetch(MCC_URL + '?t=' + Date.now(), { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) throw new Error('Không tải được đề vẽ đồ thị MCC (mcc-data.js)');
    let s = res.getContentText('UTF-8');
    s = s.replace(/\/\*[\s\S]*?\*\//g, '');
    const a = s.indexOf('['), b = s.lastIndexOf(']');
    s = s.slice(a, b + 1).replace(/([{,]\s*)([A-Za-z_]\w*)\s*:/g, '$1"$2":').replace(/,\s*([\]}])/g, '$1');
    const arr = JSON.parse(s).filter(function (x) { return x; });
    txt = JSON.stringify(arr);
    cache.put('mcc_bank', txt, 21600);
  }
  return JSON.parse(txt);
}
/* Chạy hàm này sau khi thêm/sửa đề trong mcc-data.js (hoặc chờ tối đa 6 giờ) */
function capNhatDeMCC() { Logger.log('Đã nạp ' + mccBank_(true).length + ' đề vẽ đồ thị MCC'); }
function mccSolve_(q) {
  const t = q.t || 20, re = q.ni - q.dv, bp = [];
  q.lims.forEach(function (L) { bp.push({ v: Math.round(L / (q.wd / 100)), s: 'd' }); });
  if (q.plim && q.fp.length > 1) bp.push({ v: Math.round(q.plim / (q.wp / 100)), s: 'p' });
  bp.push({ v: Math.round(re / (q.we / 100)), s: 'e' });
  bp.sort(function (a, b) { return a.v - b.v; });
  const kd = q.rates.map(function (r) { return r * (1 - t / 100); });
  const kp = q.fp.map(function (x) { return q.Dp / (q.Pp - x) * 100; });
  const D1 = q.D0 * (1 + q.g / 100), ke = D1 / q.P0 * 100 + q.g, kn = D1 / (q.P0 * (1 - q.f / 100)) * 100 + q.g;
  const w = [0].concat(bp.map(function (b) { return b.v; })).map(function (x) {
    const di = bp.filter(function (b) { return b.s === 'd' && b.v <= x; }).length;
    const pi = bp.filter(function (b) { return b.s === 'p' && b.v <= x; }).length;
    const e = bp.some(function (b) { return b.s === 'e' && b.v <= x; }) ? kn : ke;
    return Math.round((q.wd / 100 * kd[di] + q.wp / 100 * kp[pi] + q.we / 100 * e) * 100 + 1e-9) / 100;
  });
  return { bp: bp.map(function (b) { return b.v; }), w: w };
}
function mccGrade_(qid, given) {
  const k = Number(String(qid).split('-')[1]), bank = mccBank_(), q = bank[k - 1];
  if (!q) throw new Error('Không tìm thấy đề vẽ đồ thị ' + qid);
  const key = mccSolve_(q), a = parse_(given, null), n = key.bp.length, tot = 2 * n + 1;
  let good = 0;
  if (a && Number(a.n) === n) {
    for (let i = 0; i < n; i++) { if (candidates_((a.bp || [])[i]).some(function (x) { return Math.abs(x - key.bp[i]) <= 1; })) good++; }
    for (let j = 0; j <= n; j++) { if (candidates_((a.w || [])[j]).some(function (x) { return Math.abs(x - key.w[j]) <= 0.021; })) good++; }
  }
  const pt = Math.round(MCC_POINTS * good / tot * 100) / 100;
  return { q: qid, a: given, ok: good === tot, k: JSON.stringify(key), u: '', s: '', pt: pt, mx: MCC_POINTS, good: good, tot: tot };
}

/* ---------- Chấm điểm ---------- */
function candidates_(s) {
  s = String(s == null ? '' : s).trim().replace(/\s+/g, '').replace(/[^\d.,\-+]/g, '');
  if (!s) return [];
  const out = [];
  const add = function (x) { const n = parseFloat(x); if (!isNaN(n)) out.push(n); };
  add(s.replace(/\./g, '').replace(',', '.'));      // kiểu VN: 1.234,56
  add(s.replace(/,/g, ''));                          // kiểu EN: 1,234.56
  if (s.indexOf(',') >= 0 && s.indexOf('.') < 0) add(s.replace(',', '.')); // 3,14
  return out;
}
function keyMap_() {
  const m = {};
  rows_('DapAn').forEach(function (r) { m[String(r[0])] = r; });
  return m;
}
function grade_(qids, answers, km) {
  let score = 0, correct = 0;
  const detail = qids.map(function (qid) {
    const given = answers[qid] == null ? '' : String(answers[qid]).trim();
    if (String(qid).indexOf('MCC-') === 0) {
      const d = mccGrade_(qid, given);
      score += d.pt; if (d.ok) correct++;
      return d;
    }
    const r = km[qid];
    const pts = Number(r[6]) || 5;
    let ok = false;
    if (r[1] === 'MCQ') {
      ok = given.toUpperCase() === String(r[2]).toUpperCase();
    } else {
      const ans = Number(String(r[2]).replace(',', '.'));
      const tol = Math.max(Number(String(r[4]).replace(',', '.')) || 0.015, Math.abs(ans) * (Number(String(r[5]).replace(',', '.')) || 0.003));
      ok = candidates_(given).some(function (x) { return Math.abs(x - ans) <= tol + 1e-9; });
    }
    if (ok) { score += pts; correct++; }
    return { q: qid, a: given, ok: ok, k: r[2], u: r[3], s: solKey_(qid) };
  });
  return { score: Math.round(score * 100) / 100, correct: correct, detail: detail };
}

/* ---------- Phiên làm bài (mỗi sinh viên chỉ có 1 đề đang làm) ---------- */
// Cột BaiLam: 0 MaLuot,1 MSV,2 HoTen,3 Lop,4 Tuan,5 BatDau,6 CapNhat,7 TrangThai,8 SoLanLuu,9 DanhSachCau,10 BaiLamNhap,11 Giay,12 Diem,13 SoCauDung,14 SoCau,15 NopLuc,16 ChiTiet
// Khóa giải mã lời giải (khớp với file solutions.json trên GitHub). KHÔNG chia sẻ.
const SOL_SECRET = 'ywb3mfb6czfh75umisi3isrt';
function solKey_(qid) {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, SOL_SECRET + qid, Utilities.Charset.UTF_8);
  return b.map(function (x) { return ('0' + ((x < 0 ? x + 256 : x)).toString(16)).slice(-2); }).join('');
}
// Câu hỏi NGOÀI chương trình (mô hình Baumol) - bị loại khỏi mọi đề
const EXCLUDE_IDS = ["W6-M002", "W6-M014", "W6-M015", "W6-M016", "W6-F001", "W6-F021", "W6-F041", "W6-F061", "W6-F080", "W6-F099", "W6-F118", "W6-F138"];
function mySessions_(msv) {
  const v = sheet_('BaiLam').getDataRange().getValues(), out = [];
  for (let i = 1; i < v.length; i++) if (str_(v[i][1]) === msv) out.push({ row: i + 1, v: v[i] });
  return out;
}
function parse_(x, d) { try { return JSON.parse(x); } catch (e) { return d; } }
function sessOut_(s) {
  return { id: s.v[0], week: Number(s.v[4]), qids: parse_(s.v[9], []), answers: parse_(s.v[10], {}), seconds: Number(s.v[11]) || 0, saves: Number(s.v[8]) || 0, maxSaves: MAX_SAVES, startedAt: iso_(s.v[5]) };
}
function cfgOf_(wk) { return getConfig_().filter(function (c) { return c.week === wk; })[0]; }
function shuffle_(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

function state_(u) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    let ss = mySessions_(u.msv);
    // Tuần đã đóng mà còn bài dở -> tự động nộp bài bằng bản đã lưu gần nhất
    ss.filter(function (s) { return s.v[7] === 'DANG_LAM'; }).reverse().forEach(function (s) {
      const c = cfgOf_(Number(s.v[4]));
      if (!u.admin && (!c || !isOpen_(c, Date.now()))) {
        const ans = parse_(s.v[10], {});
        if (Object.keys(ans).length === 0) sheet_('BaiLam').deleteRow(s.row); // chưa làm gì -> hủy, KHÔNG ghi 0 điểm
        else finalize_(s, ans, Number(s.v[11]) || 0, true);
      }
    });
    ss = mySessions_(u.msv);
    const act = ss.filter(function (s) { return s.v[7] === 'DANG_LAM'; })[0];
    const attempts = ss.filter(function (s) { return s.v[7] === 'DA_NOP'; }).map(function (s) {
      return { id: s.v[0], time: iso_(s.v[15]), week: Number(s.v[4]), score: Number(s.v[12]), correct: Number(s.v[13]), total: Number(s.v[14]), seconds: Number(s.v[11]) || 0, detail: parse_(s.v[16], []) };
    });
    return { ok: true, active: act ? sessOut_(act) : null, attempts: attempts };
  } finally { lock.releaseLock(); }
}

function start_(u, req) {
  const wk = Number(req.week);
  if (WEEKS.indexOf(wk) < 0) throw new Error('Tuần không hợp lệ');
  const c = cfgOf_(wk);
  if (!u.admin && (!c || !isOpen_(c, Date.now()))) throw new Error('Tuần ' + wk + ' hiện đang khóa');
  const hasMCC = MCC_WEEKS.indexOf(wk) >= 0;
  const mccIds = hasMCC ? ['MCC-' + (1 + Math.floor(Math.random() * mccBank_().length))] : [];
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = mySessions_(u.msv);
    const act = ss.filter(function (s) { return s.v[7] === 'DANG_LAM'; })[0];
    if (act) throw new Error('Bạn đang làm dở một đề (tuần ' + act.v[4] + '). Hãy hoàn thành và nộp đề đó trước khi làm đề khác.');
    let all;
    if (wk >= 100) { // đề tổng hợp / theo chương: 20 câu, bốc luân phiên giữa các tuần
      const isM = wk === 101 || (wk >= 200 && wk < 300), N = 20 - mccIds.length, perWeek = {};
      const only = wk >= 200 ? (CHAPTER_WEEKS[wk % 100] || []).map(function (x) { return 'W' + x; }) : null;
      rows_('DapAn').forEach(function (r) {
        if (EXCLUDE_IDS.indexOf(String(r[0])) >= 0 || r[1] !== (isM ? 'MCQ' : 'FILL')) return;
        const w = String(r[0]).split('-')[0];
        if (only && only.indexOf(w) < 0) return;
        (perWeek[w] = perWeek[w] || []).push(String(r[0]));
      });
      const ws = shuffle_(Object.keys(perWeek)); ws.forEach(function (w) { shuffle_(perWeek[w]); });
      const pk = [];
      for (let round = 0; pk.length < N && round < 60; round++) for (let i = 0; i < ws.length && pk.length < N; i++) { const a = perWeek[ws[i]]; if (a.length) pk.push(a.pop()); }
      if (pk.length < N) throw new Error('Ngân hàng câu hỏi chưa đủ câu');
      all = shuffle_(pk).concat(mccIds);
    } else {
      const pool = rows_('DapAn').filter(function (r) { return String(r[0]).indexOf('W' + wk + '-') === 0 && EXCLUDE_IDS.indexOf(String(r[0])) < 0; });
      const mcq = shuffle_(pool.filter(function (r) { return r[1] === 'MCQ'; }));
      const fill = pool.filter(function (r) { return r[1] === 'FILL'; });
      const nM = wk === 1 ? 20 : 5, nF = wk === 1 ? 0 : 15 - mccIds.length;
      const qids = mcq.slice(0, nM).map(function (r) { return r[0]; });
      // Câu tính toán: chọn lần lượt từ các dạng bài khác nhau để đa dạng
      const byType = {};
      fill.forEach(function (r) { (byType[r[8]] = byType[r[8]] || []).push(r[0]); });
      const types = shuffle_(Object.keys(byType));
      types.forEach(function (t) { shuffle_(byType[t]); });
      const picked = [];
      for (let round = 0; picked.length < nF && round < 50; round++) {
        for (let i = 0; i < types.length && picked.length < nF; i++) { const a = byType[types[i]]; if (a.length) picked.push(a.pop()); }
      }
      shuffle_(picked);
      all = qids.concat(picked);
      if (all.length < nM + nF) throw new Error('Ngân hàng câu hỏi tuần ' + wk + ' chưa đủ câu');
      all = all.concat(mccIds); // câu vẽ đồ thị đặt cuối đề
    }
    const id = 'S' + Utilities.getUuid().replace(/-/g, '').slice(0, 12);
    const now = new Date().toISOString();
    sheet_('BaiLam').appendRow([id, u.msv, u.name, u.lop, wk, now, now, 'DANG_LAM', 0, JSON.stringify(all), '{}', 0, '', '', all.length, '', '']);
    return { ok: true, active: { id: id, week: wk, qids: all, answers: {}, seconds: 0, saves: 0, maxSaves: MAX_SAVES, startedAt: now } };
  } finally { lock.releaseLock(); }
}

function findActive_(u, id) {
  const s = mySessions_(u.msv).filter(function (x) { return x.v[0] === id; })[0];
  if (!s) throw new Error('Không tìm thấy lượt làm bài');
  if (s.v[7] !== 'DANG_LAM') throw new Error('Đề này đã được nộp, không thể làm lại');
  return s;
}
function cleanAnswers_(a, qids) {
  const o = {};
  qids.forEach(function (q) { if (a && a[q] != null && String(a[q]).trim() !== '') o[q] = String(a[q]).slice(0, String(q).indexOf('MCC-') === 0 ? 600 : 40); });
  return o;
}
function save_(u, req) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const s = findActive_(u, str_(req.id));
    const qids = parse_(s.v[9], []);
    const ans = cleanAnswers_(req.answers, qids);
    const secs = Math.max(Number(s.v[11]) || 0, Math.round(Number(req.seconds) || 0));
    const saves = Number(s.v[8]) || 0;
    if (!u.admin && saves >= MAX_SAVES) { // lưu quá số lần cho phép -> tự động chấm và nộp
      const res = finalize_(s, ans, secs, true);
      return Object.assign({ ok: true, finished: true, auto: true }, res);
    }
    const sh = sheet_('BaiLam');
    sh.getRange(s.row, 7, 1, 1).setValue(new Date().toISOString());
    sh.getRange(s.row, 9, 1, 1).setValue(saves + 1);
    sh.getRange(s.row, 11, 1, 2).setValues([[JSON.stringify(ans), secs]]);
    return { ok: true, finished: false, saves: saves + 1, maxSaves: MAX_SAVES };
  } finally { lock.releaseLock(); }
}
function discard_(u, req) { // hủy đề chưa làm (chưa có đáp án nào) - không tính điểm
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const s = findActive_(u, str_(req.id));
    if (Object.keys(parse_(s.v[10], {})).length > 0) throw new Error('Đề đã có bài làm, hãy nộp bài thay vì hủy');
    sheet_('BaiLam').deleteRow(s.row);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
/* CHẠY THỦ CÔNG 1 LẦN trong Apps Script: xóa các lượt "nộp" không có đáp án nào (điểm 0 do tự động nộp) */
function cleanupEmptyAttempts() {
  const sh = sheet_('BaiLam'), v = sh.getDataRange().getValues(); let n = 0;
  for (let i = v.length - 1; i >= 1; i--) {
    if (v[i][7] === 'DA_NOP' && Object.keys(parse_(v[i][10], {})).length === 0) { sh.deleteRow(i + 1); n++; }
  }
  Logger.log('Đã xóa ' + n + ' lượt trống');
}
/* CHẠY THỦ CÔNG 1 LẦN: xóa các MSV không thuộc danh sách gốc (286 SV + GV) khỏi tab SinhVien, kèm toàn bộ bài làm của họ trong BaiLam.
   Sinh viên thiếu tên: thầy tự thêm dòng vào tab SinhVien SAU khi chạy hàm này. */
const ROSTER_MSV = ["23107600096", "23107600139", "23107600089", "23107600126", "23107600043", "23107600104", "23107600109", "23107600076", "23107600101", "23107600091", "23107600111", "23107600131", "23107600108", "23107600051", "23107600084", "23107600124", "23107600088", "23107600071", "23107600103", "23107600107", "23107600079", "23107600167", "23107600110", "23107600086", "23107600136", "23107600116", "23107600082", "23107600035", "23107600090", "23107600093", "23107600094", "23107600070", "23107600083", "23107600145", "23107600075", "23107600113", "23107600074", "23107600128", "23107600153", "23107600137", "23107600114", "23107600141", "23107600130", "23107600149", "23107600121", "23107600059", "23107600125", "23107600169", "23107600046", "23107600087", "23107600148", "23107600092", "23107600099", "23107600122", "23107600073", "23107600158", "23107600098", "23107600147", "23107600154", "23107600162", "23107600097", "23107600072", "23107600119", "23107600085", "23107600081", "24107200207", "24107200155", "24107200182", "24107200147", "24107200195", "24107200165", "24107200176", "24107200157", "24107200180", "24107200144", "24107200303", "24107200197", "24107200141", "24107200178", "24107200191", "24107200187", "24107200289", "24107200188", "24107200179", "24107200198", "24107200192", "24107200184", "24107200151", "24107200175", "24107200142", "22107200232", "24107200210", "24107200193", "24107200160", "24107200161", "24107200148", "24107200150", "24107200173", "24107200158", "24107200208", "24107200288", "24107200154", "24107200194", "24107200203", "24107200156", "24107200204", "24107200201", "24107200153", "24107200171", "24107200166", "24107200164", "24107200186", "24107200200", "24107200181", "24107200190", "24107200145", "24107200205", "24107200162", "24107200149", "24107200159", "24107200167", "24107200199", "24107200143", "24107200206", "24107200196", "24107200055", "24107200010", "24107200016", "24107200049", "24107200041", "24107200015", "24107200278", "24107200003", "24107200069", "24107200064", "24107200035", "24107200043", "24107200281", "24107200037", "24107200030", "24107200033", "24107200020", "24107200042", "24107200058", "24107200047", "24107200002", "24107200048", "24107200279", "24107200065", "24107200012", "24107200045", "24107200297", "24107200004", "24107200006", "24107200067", "24107200046", "24107200022", "24107200051", "24107200036", "24107200011", "24107200025", "24107200019", "24107200001", "24107200038", "24107200023", "24107200007", "24107200005", "24107200017", "24107200059", "24107200298", "24107200034", "24107200029", "24107200280", "24107200009", "24107200026", "24107200024", "24107200068", "24107200277", "24107200028", "24107200040", "24107200054", "24107200056", "24107200021", "24107200052", "24107200032", "24107200044", "24107200062", "24107200063", "24107200057", "24107200066", "24107200053", "24107200163", "24107200110", "24107200098", "24107200264", "24107200294", "24107200169", "24107200106", "24107200276", "24107200027", "24107200013", "24107200168", "24107200185", "24107200031", "24107200247", "24107200080", "24107200008", "24107200061", "24107200137", "24107200258", "24107200212", "24107200223", "24107200085", "24107200018", "24107200304", "24107200174", "24107200039", "24107200220", "24107200274", "24107200209", "24107200050", "24107200081", "24107200146", "24107200261", "23107200187", "23107200215", "21107200539", "24107200273", "24107200227", "24107200260", "23107200004", "24107200245", "24107200214", "24107200213", "23107200225", "24107200290", "24107200262", "24107200215", "24107200271", "24107200219", "24107200252", "24107200236", "24107200259", "24107200295", "24107200248", "24107200255", "24107200249", "24107200232", "24107200291", "24107200269", "24107200152", "24107200221", "24107200265", "24107200268", "24107200251", "24107200254", "24107200239", "24107200263", "24107200226", "23107200290", "24107200240", "24107200242", "24107200256", "24107200272", "24107200235", "24107200241", "24107200217", "24107200211", "24107200296", "24107200229", "23107200252", "24107200246", "24107200244", "24107200237", "24107200250", "24107200238", "24107200224", "24107200233", "24107200266", "24107200225", "24107200257", "24107200222", "24107200218", "24107200267", "24107200243", "24107200253"];
function xoaMSVNgoaiDanhSach() {
  const keep = {}; ROSTER_MSV.forEach(function (m) { keep[m] = 1; }); keep[ADMIN.msv] = 1;
  const out = [];
  ['SinhVien', 'BaiLam'].forEach(function (name) {
    const sh = sheet_(name), v = sh.getDataRange().getValues(), col = name === 'SinhVien' ? 0 : 1; let n = 0;
    for (let i = v.length - 1; i >= 1; i--) {
      const m = str_(v[i][col]);
      if (!keep[m]) { if (name === 'SinhVien') out.push(m + ' - ' + v[i][1]); sh.deleteRow(i + 1); n++; }
    }
    Logger.log(name + ': đã xóa ' + n + ' dòng');
  });
  Logger.log('Các MSV đã xóa: ' + out.join('; '));
}
function submit_(u, req) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const s = findActive_(u, str_(req.id));
    const qids = parse_(s.v[9], []);
    const secs = Math.max(Number(s.v[11]) || 0, Math.round(Number(req.seconds) || 0));
    const res = finalize_(s, cleanAnswers_(req.answers, qids), secs, false);
    return Object.assign({ ok: true, finished: true, auto: false }, res);
  } finally { lock.releaseLock(); }
}
function finalize_(s, answers, seconds, auto) {
  const qids = parse_(s.v[9], []);
  const g = grade_(qids, answers, keyMap_());
  const now = new Date().toISOString();
  const sh = sheet_('BaiLam');
  sh.getRange(s.row, 7, 1, 1).setValue(now);
  sh.getRange(s.row, 8, 1, 1).setValue('DA_NOP');
  sh.getRange(s.row, 11, 1, 6).setValues([[JSON.stringify(answers), seconds, g.score, g.correct, qids.length, now]]);
  sh.getRange(s.row, 17, 1, 1).setValue(JSON.stringify(g.detail));
  return { id: s.v[0], week: Number(s.v[4]), score: g.score, correct: g.correct, total: qids.length, seconds: seconds, detail: g.detail, time: now };
}

/* ---------- Bảng xếp hạng ---------- */
function leaderboard_(u, req) {
  const wk = Number(req.week);
  const overall = wk >= 100; // 100 = cả hai đề tổng hợp, 101/102 = từng loại; xếp hạng chung toàn bộ các lớp
  const lop = overall ? 'Tất cả các lớp' : (u.admin ? str_(req.lop) : u.lop);
  const best = {};
  rows_('BaiLam').forEach(function (r) {
    const rw = Number(r[4]);
    if (overall ? (wk === 100 ? (rw !== 101 && rw !== 102) : rw !== wk) : (rw !== wk || str_(r[3]) !== lop)) return;
    if (r[7] !== 'DA_NOP') return;
    const msv = str_(r[1]);
    const o = best[msv] || (best[msv] = { msv: msv, name: str_(r[2]), lop: str_(r[3]), sum: 0, n: 0, last: 0 });
    o.sum += Number(r[12]) || 0; o.n++;
    const t = toMs_(r[15]) || 0; if (t > o.last) o.last = t;
  });
  const arr = Object.keys(best).map(function (k) {
    const o = best[k];
    return { msv: o.msv, name: o.name, lop: o.lop, total: Math.round(o.sum * 100) / 100, score: Math.round(o.sum / o.n * 100) / 100, exams: o.n, last: o.last };
  });
  // Xếp hạng tuần: theo TỔNG điểm các lượt làm (bằng nhau thì xét điểm trung bình, rồi ai nộp sớm hơn). Xếp hạng tổng hợp: theo điểm trung bình.
  if (overall) arr.sort(function (a, b) { return b.score - a.score || a.exams - b.exams || a.last - b.last; });
  else arr.sort(function (a, b) { return b.total - a.total || b.score - a.score || a.last - b.last; });
  let prev = null, rank = 0;
  arr.forEach(function (x, i) {
    if (!prev || prev.score !== x.score || prev.exams !== x.exams || prev.total !== x.total) rank = i + 1;
    x.rank = rank; prev = x;
    x.me = x.msv === u.msv;
    x.msv = x.msv.length > 4 ? '***' + x.msv.slice(-4) : x.msv;
    delete x.last;
  });
  return { ok: true, week: wk, lop: lop, rows: arr };
}
