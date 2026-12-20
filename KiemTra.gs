/**
 * Kiểm tra đầu giờ tuần 14 – 15 phút, mỗi sinh viên 1 câu ngẫu nhiên, làm 1 lần.
 * Dùng chung session_, sheet_, str_, candidates_… của Code.gs. Đề + đáp án nằm ở KT14Bank.gs (không công khai).
 * Kết quả ghi vào tab "KiemTra" (tự tạo khi cần).
 */
const KT_MINUTES = 15;          // thời gian làm bài
const KT_GRACE_SEC = 60;        // bù trễ mạng khi nộp
const KT_MAX_VIOL = 2;          // lần vi phạm thứ 1: cảnh báo; lần thứ 2: tự nộp bài + đình chỉ
const KT_HEAD = ['MSV', 'HoTen', 'Lop', 'CauSo', 'BatDau', 'HanNop', 'TrangThai', 'BaiLam', 'Diem', 'NopLuc', 'SoViPham', 'NhatKyViPham', 'ChiTiet'];
// Trạng thái: DANG_LAM | DA_NOP | DINH_CHI (bị đình chỉ do vi phạm – bài vẫn được chấm theo phần đã làm)

function ktSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('KiemTra');
  if (!sh) {
    sh = ss.insertSheet('KiemTra'); sh.appendRow(KT_HEAD); sh.setFrozenRows(1);
    sh.getRange('A2:C5000').setNumberFormat('@'); sh.getRange('E2:F5000').setNumberFormat('@'); sh.getRange('J2:J5000').setNumberFormat('@');
  }
  return sh;
}
function ktCfg_() {
  const p = PropertiesService.getScriptProperties();
  return { open: p.getProperty('KT14_OPEN') === 'TRUE', from: p.getProperty('KT14_FROM') || '', to: p.getProperty('KT14_TO') || '' };
}
function ktIsOpen_(c) { return isOpen_(c, Date.now()); }
function ktRows_() {
  const v = ktSheet_().getDataRange().getValues();
  const out = [];
  for (let i = 1; i < v.length; i++) if (str_(v[i][0])) out.push({ row: i + 1, v: v[i] });
  return out;
}
function ktMine_(msv) { return ktRows_().filter(function (r) { return str_(r.v[0]) === msv; })[0]; }
function ktQ_(n) { return KT14_BANK.filter(function (q) { return q.n === Number(n); })[0]; }
function ktPublic_(q) { // đề gửi cho sinh viên – không có đáp án
  return { n: q.n, title: q.t, stem: q.s, parts: q.p.map(function (x) { return { l: x[0], q: x[1], pts: x[2], u: x[3] }; }) };
}
function ktLog_(r) { return parse_(r.v[11], []); }
function ktOut_(r) {
  const st = str_(r.v[6]);
  const o = { status: st, n: Number(r.v[3]), startedAt: str_(r.v[4]), deadline: str_(r.v[5]), viol: Number(r.v[10]) || 0, max: KT_MAX_VIOL };
  if (st !== 'DANG_LAM') { o.score = Number(r.v[8]); o.submittedAt = str_(r.v[9]); const d = parse_(r.v[12], []); o.right = d.filter(function (x) { return x.ok; }).length; o.parts = d.length; }
  return o;
}

/* Chấm 1 câu: điểm = 10 × (tổng điểm các ý đúng / tổng điểm các ý) */
function ktGrade_(q, answers) {
  let got = 0, tot = 0; const detail = [];
  q.p.forEach(function (x) {
    const given = str_(answers && answers[x[0]]), a = Number(x[4]), tol = Number(x[5]) + 1e-9;
    let c = candidates_(given);
    if (x[3] === '%') c = c.concat(c.map(function (v) { return v * 100; })); // chấp nhận 0,0784 cho 7,84%
    const ok = c.some(function (v) { return Math.abs(v - a) <= tol; });
    tot += x[2]; if (ok) got += x[2];
    detail.push({ l: x[0], given: given, ok: ok });
  });
  return { score: Math.round(10 * got / tot * 100) / 100, detail: detail };
}
function ktFinalize_(r, answers, status, note) {
  const q = ktQ_(r.v[3]); const g = ktGrade_(q, answers || {});
  const sh = ktSheet_(), now = new Date().toISOString();
  sh.getRange(r.row, 7, 1, 1).setValue(status);
  sh.getRange(r.row, 8, 1, 3).setValues([[JSON.stringify(answers || {}), g.score, now]]);
  sh.getRange(r.row, 13).setValue(JSON.stringify(g.detail));
  if (note) { const log = ktLog_(r); log.push({ t: now, e: note }); sh.getRange(r.row, 12).setValue(JSON.stringify(log)); r.v[11] = JSON.stringify(log); }
  r.v[6] = status; r.v[7] = JSON.stringify(answers || {}); r.v[8] = g.score; r.v[9] = now; r.v[12] = JSON.stringify(g.detail);
  return r;
}
/* Quá hạn mà chưa nộp → chấm theo bài đã tự lưu */
function ktExpire_(r) {
  if (r && str_(r.v[6]) === 'DANG_LAM' && Date.now() > Date.parse(r.v[5]) + KT_GRACE_SEC * 1000)
    ktFinalize_(r, parse_(r.v[7], {}), 'DA_NOP', 'Hết giờ – hệ thống tự nộp');
  return r;
}
function ktActive_(u) {
  const r = ktExpire_(ktMine_(u.msv));
  if (!r || str_(r.v[6]) !== 'DANG_LAM') throw new Error('Bạn không có bài kiểm tra đang làm');
  return r;
}

function ktInfo_(u) {
  const r = ktExpire_(ktMine_(u.msv));
  const o = { ok: true, cfg: ktCfg_(), minutes: KT_MINUTES, maxViol: KT_MAX_VIOL, mine: r ? ktOut_(r) : null };
  o.isOpen = ktIsOpen_(o.cfg);
  return o;
}

function ktStart_(u, req) {
  const cfg = ktCfg_();
  if (!u.admin && !ktIsOpen_(cfg)) throw new Error('Bài kiểm tra hiện chưa mở');
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const sh = ktSheet_();
    let r = ktExpire_(ktMine_(u.msv));
    if (r && str_(r.v[6]) !== 'DANG_LAM') {
      if (!u.admin) throw new Error('Bạn đã làm bài kiểm tra này rồi (mỗi sinh viên chỉ được làm 1 lần)');
      sh.deleteRow(r.row); r = null; // giảng viên được làm thử nhiều lần
    }
    if (r) { // đang làm dở (tải lại trang / mở lại) → tính là 1 lần vi phạm nếu chưa ghi nhận
      if (req.resume !== true) {
        const log = ktLog_(r), last = log.length ? Date.parse(log[log.length - 1].t) : 0;
        if (Date.now() - last > 30000) r = ktAddViol_(r, 'Tải lại hoặc mở lại trang khi đang làm bài');
      }
      if (str_(r.v[6]) !== 'DANG_LAM') return { ok: true, kicked: true, mine: ktOut_(r) };
      return { ok: true, q: ktPublic_(ktQ_(r.v[3])), answers: parse_(r.v[7], {}), mine: ktOut_(r), remainMs: Date.parse(r.v[5]) - Date.now() };
    }
    // Bốc câu: ưu tiên câu ít được dùng nhất trong lớp để hạn chế trùng đề với bạn ngồi cạnh
    const used = {}; ktRows_().forEach(function (x) { if (str_(x.v[2]) === u.lop) used[x.v[3]] = (used[x.v[3]] || 0) + 1; });
    let min = Infinity; KT14_BANK.forEach(function (q) { min = Math.min(min, used[q.n] || 0); });
    const pool = KT14_BANK.filter(function (q) { return (used[q.n] || 0) === min; });
    const q = pool[Math.floor(Math.random() * pool.length)];
    const now = Date.now(), dl = new Date(now + KT_MINUTES * 60000).toISOString();
    sh.appendRow([u.msv, u.name, u.lop, q.n, new Date(now).toISOString(), dl, 'DANG_LAM', '{}', '', '', 0, '[]', '']);
    SpreadsheetApp.flush();
    r = ktMine_(u.msv);
    return { ok: true, q: ktPublic_(q), answers: {}, mine: ktOut_(r), remainMs: KT_MINUTES * 60000 };
  } finally { lock.releaseLock(); }
}

function ktClean_(a, q) {
  const o = {}; if (!a || typeof a !== 'object') return o;
  q.p.forEach(function (x) { if (a[x[0]] != null) o[x[0]] = String(a[x[0]]).slice(0, 40); });
  return o;
}
function ktSave_(u, req) {
  const r = ktActive_(u);
  ktSheet_().getRange(r.row, 8).setValue(JSON.stringify(ktClean_(req.answers, ktQ_(r.v[3]))));
  return { ok: true, remainMs: Date.parse(r.v[5]) - Date.now() };
}
function ktAddViol_(r, what) {
  const sh = ktSheet_(), log = ktLog_(r), n = (Number(r.v[10]) || 0) + 1;
  log.push({ t: new Date().toISOString(), e: String(what || 'Rời khỏi màn hình làm bài').slice(0, 120) });
  sh.getRange(r.row, 11, 1, 2).setValues([[n, JSON.stringify(log)]]);
  r.v[10] = n; r.v[11] = JSON.stringify(log);
  if (n >= KT_MAX_VIOL) ktFinalize_(r, parse_(r.v[7], {}), 'DINH_CHI', 'Vi phạm ' + n + ' lần – tự nộp bài và đình chỉ');
  return r;
}
function ktViolation_(u, req) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const r = ktActive_(u);
    if (req.answers) { const a = ktClean_(req.answers, ktQ_(r.v[3])); ktSheet_().getRange(r.row, 8).setValue(JSON.stringify(a)); r.v[7] = JSON.stringify(a); }
    ktAddViol_(r, req.what);
    return { ok: true, kicked: str_(r.v[6]) !== 'DANG_LAM', mine: ktOut_(r) };
  } finally { lock.releaseLock(); }
}
function ktSubmit_(u, req) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const r = ktMine_(u.msv);
    if (!r || str_(r.v[6]) !== 'DANG_LAM') { if (r) return { ok: true, mine: ktOut_(ktExpire_(r)) }; throw new Error('Bạn không có bài kiểm tra đang làm'); }
    const late = Date.now() > Date.parse(r.v[5]) + KT_GRACE_SEC * 1000;
    const ans = late ? parse_(r.v[7], {}) : ktClean_(req.answers, ktQ_(r.v[3]));
    ktFinalize_(r, ans, 'DA_NOP', late ? 'Nộp sau khi hết giờ – chấm theo bài đã lưu' : (req.auto ? 'Hết giờ – tự nộp' : ''));
    return { ok: true, mine: ktOut_(r) };
  } finally { lock.releaseLock(); }
}

/* ---------- Giảng viên ---------- */
function ktAdmin_(u, req) {
  if (!u.admin) throw new Error('Chỉ giảng viên');
  const p = PropertiesService.getScriptProperties();
  if (req.op === 'setCfg') {
    p.setProperty('KT14_OPEN', req.cfg && req.cfg.open ? 'TRUE' : 'FALSE');
    p.setProperty('KT14_FROM', req.cfg && req.cfg.from ? new Date(req.cfg.from).toISOString() : '');
    p.setProperty('KT14_TO', req.cfg && req.cfg.to ? new Date(req.cfg.to).toISOString() : '');
  } else if (req.op === 'reset') { // cho 1 sinh viên làm lại
    const r = ktMine_(str_(req.msv)); if (r) ktSheet_().deleteRow(r.row);
  }
  const rows = ktRows_().map(function (r) {
    ktExpire_(r);
    return { msv: str_(r.v[0]), name: str_(r.v[1]), lop: str_(r.v[2]), n: Number(r.v[3]), status: str_(r.v[6]), score: r.v[8] === '' ? null : Number(r.v[8]), viol: Number(r.v[10]) || 0, log: ktLog_(r), startedAt: str_(r.v[4]) };
  });
  return { ok: true, cfg: ktCfg_(), rows: rows };
}

/* Chạy trong trình soạn thảo để mở nhanh bài kiểm tra (không cần vào web) */
function moKiemTraTuan14() { PropertiesService.getScriptProperties().setProperty('KT14_OPEN', 'TRUE'); Logger.log('Đã MỞ kiểm tra tuần 14'); }
function khoaKiemTraTuan14() { PropertiesService.getScriptProperties().setProperty('KT14_OPEN', 'FALSE'); Logger.log('Đã KHÓA kiểm tra tuần 14'); }
