(function () {
'use strict';
var CFG = window.APP_CONFIG, MAXA = CFG.MAX_ATTEMPTS || 5;
var CLASSES = ['DHTM18A4HN', 'DHTM18A1CL', 'DHTM18A1HN', 'DHTM18A3HN', 'DHLQ17A2HN'];
var ST = { active: null, qmap: {}, user: null, token: null, bank: null, config: [], history: [], tab: 'home', exam: null, timer: null, busy: false };
var $ = function (s) { return document.querySelector(s); };
var app = $('#app');
window.QT = { api: function (a, d) { return api(a, d); }, ST: ST, go: function (t) { go(t); }, logout: function () { logout(true); }, esc: function (s) { return esc(s); }, toast: function (m) { toast(m); }, fmtDate: function (d) { return fmtDate(d); }, cfg: function () { return CFG; } };

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fmtNum(x, d) { if (x == null || isNaN(x)) return ''; return Number(x).toLocaleString('vi-VN', { minimumFractionDigits: d == null ? 0 : d, maximumFractionDigits: d == null ? 2 : d }); }
function fmtTime(sec) { sec = Math.max(0, Math.floor(sec)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(s).padStart(2, '0'); }
function fmtDate(iso) { return iso ? new Date(iso).toLocaleString('vi-VN', { hour12: false, dateStyle: 'short', timeStyle: 'short' }) : ''; }
function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.remove('hidden'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.add('hidden'); }, 3500); }
function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } return null; }

function api(action, data) {
  if (/DAN-URL/.test(CFG.API_URL)) return Promise.reject(new Error('Chưa cấu hình API_URL trong config.js'));
  var body = Object.assign({ action: action, token: ST.token }, data || {});
  return fetch(CFG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (!j.ok) { if (j.error === 'SESSION_EXPIRED') { logout(true); throw new Error('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại'); } throw new Error(j.error || 'Lỗi không xác định'); }
      return j;
    });
}

/* ---------------- Dữ liệu tuần / đề ---------------- */
function weekInfo(w) { return ST.bank.weeks.filter(function (x) { return x.week === w; })[0]; }
function weekCfg(w) { return ST.config.filter(function (c) { return c.week === w; })[0] || { week: w, open: true, from: '', to: '' }; }
function isOpen(c) { var n = Date.now(); if (!c.open) return false; if (c.from && n < Date.parse(c.from)) return false; if (c.to && n > Date.parse(c.to)) return false; return true; }
function lockText(c) { if (!c.open) return 'Đang khóa'; if (c.from && Date.now() < Date.parse(c.from)) return 'Mở lúc ' + fmtDate(c.from); if (c.to && Date.now() > Date.parse(c.to)) return 'Đã đóng lúc ' + fmtDate(c.to); return ''; }
function findQuestion(qid) {
  if (!ST.qmap[qid] && window.MCC && window.MCC.isId(qid)) ST.qmap[qid] = window.MCC.question(qid);
  return ST.qmap[qid] || null;
}
var L = 'ABCD';
function wkLabel(w) { return w === 101 ? 'Tổng hợp lý thuyết' : w === 102 ? 'Tổng hợp tính toán' : w >= 300 ? 'Chương ' + (w % 100) + ' – Bài tập' : w >= 200 ? 'Chương ' + (w % 100) + ' – Lý thuyết' : 'Tuần ' + w; }
var CHAPTERS = [[1, 'Tổng quan về QTTC trong DNTM', 'Tuần 1'], [2, 'Giá trị thời gian của tiền tệ', 'Tuần 2'], [3, 'Phân tích tình hình tài chính DN', 'Tuần 3–4'], [4, 'Quản trị vốn lưu động', 'Tuần 6–7'], [5, 'Chi phí sử dụng vốn của DN', 'Tuần 8–10'], [6, 'Hoạch định tài chính trong DN', 'Tuần 12–14']];
function keyText(q, d) {
  if (!q) return String(d.k);
  if (q.type === 'mcq') { var i = L.indexOf(d.k); return d.k + '. ' + (q.options[i] || ''); }
  return fmtNum(Number(d.k), 2) + ' ' + (d.u || '');
}
function ansText(q, d) {
  if (!d.a) return '(bỏ trống)';
  if (q && q.type === 'mcq') { var i = L.indexOf(String(d.a).toUpperCase()); return d.a + '. ' + (q.options[i] || ''); }
  return d.a + (q && q.unit ? ' ' + q.unit : '');
}

/* ---------------- Khung chung ---------------- */
function setNav() {
  var tabs = [['home', 'Ôn tập theo tuần'], ['theory', 'Ôn lý thuyết'], ['chapter', 'Ôn theo chương'], ['mix', 'Ôn tổng hợp'], ['test', 'Kiểm tra'], ['slides', 'Slide bài giảng'], ['history', 'Lịch sử làm bài'], ['rank', 'Bảng xếp hạng']];
  if (ST.user.admin) { tabs.push(['admin', 'Quản trị']); }
  $('#nav').innerHTML = tabs.map(function (t) { return '<button data-t="' + t[0] + '" class="' + (ST.tab === t[0] ? 'on' : '') + '">' + t[1] + (t[0] === 'slides' ? ' <span class="soon">Soon</span>' : '') + '</button>'; }).join('');
  $('#whoami').textContent = ST.user.name + ' · ' + ST.user.msv + ' · ' + ST.user.lop;
  $('#top').classList.remove('hidden');
}
$('#nav').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) go(b.getAttribute('data-t')); });
$('#logout').addEventListener('click', function () { if (!ST.exam || confirm('Bài đang làm chưa lưu sẽ được giữ nháp trên máy này. Đăng xuất?')) logout(); });

function go(tab) {
  stopTimer(); ST.exam = null; ST.tab = tab; setNav(); showFoot(tab === 'home' || tab === 'theory' || tab === 'mix' || tab === 'chapter' || tab === 'slides' || tab === 'test');
  if (tab === 'home') renderHome(); else if (tab === 'theory') renderTheory(); else if (tab === 'mix') renderMix(); else if (tab === 'chapter') renderChapter(); else if (tab === 'slides') renderSlides(); else if (tab === 'test') { if (window.KT) window.KT.render(app); } else if (tab === 'history') renderHistory(); else if (tab === 'rank') renderRank(); else if (tab === 'admin') renderAdmin();
  window.scrollTo(0, 0);
}
function logout(silent) {
  stopTimer(); ST.user = null; ST.token = null; ST.exam = null; ST.active = null; store('qttc_session', null);
  $('#top').classList.add('hidden'); renderLogin();
}
function showFoot(on) { var f = $('#foot'); if (f) f.classList.toggle('hidden', !on); }
function stopTimer() { if (ST.timer) { clearInterval(ST.timer); ST.timer = null; } }

/* ---------------- Đăng nhập ---------------- */
function renderLogin(msg) {
  showFoot(false);
  var prev = store('qttc_last') || {};
  app.innerHTML = '<div class="card login"><h1>Đăng nhập ôn tập</h1><p class="mut">Môn Quản trị tài chính trong doanh nghiệp thương mại</p>' +
    '<label>Họ và tên</label><input id="l_name" autocomplete="name" value="' + esc(prev.name || '') + '">' +
    '<label>Mã sinh viên</label><input id="l_msv" inputmode="numeric" autocomplete="off" value="' + esc(prev.msv || '') + '">' +
    '<label>Lớp học phần</label><select id="l_lop"><option value="">-- Chọn lớp --</option>' + CLASSES.concat(['GV_admin']).map(function (c) { return '<option ' + (prev.lop === c ? 'selected' : '') + '>' + c + '</option>'; }).join('') + '</select>' +
    '<div id="l_keyw" class="hidden"><label>Mật khẩu giảng viên</label><input id="l_key" type="password"></div>' +
    '<div id="l_err" class="err ' + (msg ? '' : 'hidden') + '">' + esc(msg || '') + '</div>' +
    '<p><button id="l_go" class="btn" style="width:100%">Đăng nhập</button></p></div>';
  var sel = $('#l_lop'); var sync = function () { $('#l_keyw').classList.toggle('hidden', sel.value !== 'GV_admin'); }; sel.onchange = sync; sync();
  var doLogin = function () {
    var b = $('#l_go'), err = $('#l_err'); err.classList.add('hidden'); b.disabled = true; b.textContent = 'Đang đăng nhập…';
    var d = { name: $('#l_name').value, msv: $('#l_msv').value, lop: sel.value, key: $('#l_key').value };
    api('login', d).then(function (j) {
      ST.user = j.user; ST.token = j.token; ST.config = j.config; store('qttc_session', { token: j.token, user: j.user, t: Date.now() }); store('qttc_last', { name: d.name, msv: d.msv, lop: d.lop });
      return afterLogin();
    }).catch(function (e) { err.textContent = e.message; err.classList.remove('hidden'); b.disabled = false; b.textContent = 'Đăng nhập'; });
  };
  $('#l_go').onclick = doLogin;
  app.onkeydown = function (e) { if (e.key === 'Enter' && $('#l_go')) doLogin(); };
}
function afterLogin() {
  return refreshState().then(function () { ST.tab = 'home'; go('home'); if (window.KT) window.KT.check(); });
}
function refreshState() {
  return api('state').then(function (j) { ST.active = j.active; ST.history = j.attempts; });
}

/* ---------------- Trang chủ: chọn tuần ---------------- */
function weekStats(w) { var l = ST.history.filter(function (a) { return a.week === w; }); return { n: l.length, best: l.length ? Math.max.apply(null, l.map(function (a) { return a.score; })) : null }; }
function renderHome() {
  var act = ST.active;
  var html = '<h1>Chọn tuần ôn tập</h1><p class="mut">Mỗi lần bắt đầu, hệ thống <b>chọn ngẫu nhiên</b> đề từ ngân hàng câu hỏi của tuần (khác nhau giữa các sinh viên và giữa các lần làm). Tuần 1: 20 câu trắc nghiệm lý thuyết. Tuần 2–14 (trừ tuần 5, 11): 5 câu trắc nghiệm + 15 câu tính toán điền đáp số (riêng tuần 10 có 1 câu vẽ đồ thị MCC thay cho 1 câu tính toán). Mỗi câu 5 điểm, tổng 100 điểm. Bạn được <b>lưu bài tối đa ' + MAXA + ' lần</b> trong một đề; hoàn thành (nộp) đề này mới được làm đề khác.</p>';
  if (act) {
    html += '<div class="card" style="border-color:var(--pri)"><h2>Bạn đang làm dở một đề</h2><div>' + wkLabel(act.week) + ' · bắt đầu ' + esc(fmtDate(act.startedAt)) + ' · đã lưu ' + act.saves + (ST.user.admin ? ' lần' : '/' + MAXA + ' lần') + ' · thời gian đã làm ' + fmtTime(act.seconds) + '</div><p><button class="btn" id="h_resume">Tiếp tục làm đề</button></p></div>';
  }
  html += '<div class="grid">';
  ST.bank.weeks.forEach(function (w) {
    var c = weekCfg(w.week), open = isOpen(c), canStart = open || ST.user.admin, st = weekStats(w.week);
    var note = !open ? lockText(c) : (c.to ? 'Đóng lúc ' + fmtDate(c.to) : 'Không giới hạn thời gian');
    var meta = w.week === 10 ? '5 trắc nghiệm + 14 tính toán + 1 vẽ đồ thị MCC' : (w.calc ? w.theory + ' trắc nghiệm + ' + w.calc + ' tính toán' : w.theory + ' trắc nghiệm');
    html += '<div class="wk"><div class="wk-h"><span class="wk-n">Tuần ' + w.week + '</span><span class="pill ' + (open ? 'open' : 'lock') + '">' + (open ? 'Đang mở' : 'Khóa') + '</span></div>' +
      '<div class="wk-t">' + esc(w.title) + '</div><div class="wk-c">' + esc(w.chapter) + '</div>' +
      '<div class="wk-m"><span>' + meta + '</span><span>Đã nộp ' + st.n + ' đề' + (st.best != null ? ' · cao nhất ' + fmtNum(st.best, 1) : '') + '</span><span>' + esc(note) + '</span></div>' +
      '<div class="wk-b"><button class="btn start" data-w="' + w.week + '" ' + (!canStart || act ? 'disabled' : '') + '>Làm đề ngẫu nhiên</button><button class="btn sec th" data-w="' + w.week + '">Ôn lý thuyết</button></div></div>';
  });
  app.innerHTML = html + '</div>';
  var r = $('#h_resume'); if (r) r.onclick = function () { openExam(); };
  app.querySelectorAll('.th').forEach(function (b) { b.onclick = function () { ST.theoryWeek = Number(b.getAttribute('data-w')); ST.theoryTab = 'theory'; go('theory'); }; });
  app.querySelectorAll('.start').forEach(function (b) {
    b.onclick = function () {
      var wkN = b.getAttribute('data-w');
      if (!window.confirm('Bắt đầu làm đề NGẪU NHIÊN ' + wkLabel(Number(wkN)) + '?\nSau khi bắt đầu, bạn phải hoàn thành và nộp đề này mới được làm đề khác.')) return;
      b.disabled = true; b.textContent = 'Đang tạo đề…';
      api('start', { week: Number(b.getAttribute('data-w')) }).then(function (j) { ST.active = j.active; openExam(); })
        .catch(function (e) { toast(e.message); refreshState().then(renderHome); });
    };
  });
}

/* ---------------- Làm bài ---------------- */
function draftKey(id) { return 'qttc_draft_' + ST.user.msv + '_' + id; }
function openExam() {
  var a = ST.active; if (!a) return go('home');
  var d = store(draftKey(a.id));
  ST.exam = { id: a.id, week: a.week, qids: a.qids, answers: d && d.answers ? d.answers : Object.assign({}, a.answers), baseSec: a.seconds, t0: Date.now(), saves: a.saves };
  ST.tab = 'home'; setNav(); stopTimer(); showFoot(false); renderExam();
  ST.timer = setInterval(function () { var t = $('#tm'); if (t) t.textContent = fmtTime(elapsed()); }, 1000);
  window.scrollTo(0, 0);
}
function elapsed() { return ST.exam.baseSec + (Date.now() - ST.exam.t0) / 1000; }
function saveDraft() { store(draftKey(ST.exam.id), { answers: ST.exam.answers }); }
function renderExam() {
  var ex = ST.exam;
  var html = '<div class="timer"><div><b>' + wkLabel(ex.week) + ' – Đề ngẫu nhiên</b><div class="mut" id="sv">Đã lưu ' + ex.saves + (ST.user.admin ? ' lần (không giới hạn)' : '/' + MAXA + ' lần') + '</div></div><div class="t" id="tm">' + fmtTime(elapsed()) + '</div><div><button class="btn sec" id="x_save">Lưu bài</button> <button class="btn sec" id="x_dis">Hủy đề (chưa làm)</button> <button class="btn" id="x_sub">Nộp bài & chấm điểm</button></div></div>';
  ex.qids.forEach(function (id, i) {
    var q = findQuestion(id); if (!q) return;
    if (q.type === 'mcc') {
      html += '<div class="q"><div><span class="n">Câu ' + (i + 1) + '. Vẽ đồ thị chi phí sử dụng vốn cận biên (MCC)</span> <span class="mut">(5 điểm)</span></div>' + window.MCC.examHtml(q, ex.answers[q.id]) + '</div>';
      return;
    }
    html += '<div class="q"><div><span class="n">Câu ' + (i + 1) + '.</span> ' + esc(q.text) + ' <span class="mut">(5 điểm)</span></div>';
    if (q.type === 'mcq') {
      q.options.forEach(function (o, j) {
        html += '<label class="opt" style="font-weight:400;margin:0"><input type="radio" name="' + q.id + '" value="' + L[j] + '" ' + (ex.answers[q.id] === L[j] ? 'checked' : '') + '><span><b>' + L[j] + '.</b> ' + esc(o) + '</span></label>';
      });
    } else {
      html += '<div class="fill"><input data-q="' + q.id + '" inputmode="decimal" placeholder="Nhập đáp số" value="' + esc(ex.answers[q.id] || '') + '"><span>' + esc(q.unit || '') + '</span></div>';
    }
    html += '</div>';
  });
  html += '<p class="mut">Đáp số làm tròn 2 chữ số thập phân, 1 năm = 360 ngày; nhập dấu phẩy hoặc dấu chấm thập phân đều được. Bạn được lưu bài tối đa ' + MAXA + ' lần để làm tiếp sau; ' + (ST.user.admin ? '<b>Tài khoản giảng viên được lưu không giới hạn.</b>' : '<b>nếu lưu thêm lần nữa sau ' + MAXA + ' lần, bài sẽ tự động được chấm và nộp, không thể làm lại.</b>') + '</p>';
  app.innerHTML = html;
  app.querySelectorAll('input[type=radio]').forEach(function (r) { r.onchange = function () { ex.answers[r.name] = r.value; saveDraft(); }; });
  app.querySelectorAll('input[data-q]').forEach(function (r) { r.oninput = function () { ex.answers[r.getAttribute('data-q')] = r.value; saveDraft(); }; });
  if (window.MCC) {
    var onMcc = function (qid, val) { if (val) ex.answers[qid] = val; else delete ex.answers[qid]; saveDraft(); };
    onMcc.saved = function (qid) { return ex.answers[qid]; };
    window.MCC.bind(app, onMcc);
  }
  $('#x_dis').onclick = discardExam;
  $('#x_save').onclick = saveExam;
  $('#x_sub').onclick = submitExam;
}
function discardExam() {
  if (!confirm('Hủy đề này? Chỉ hủy được khi bạn CHƯA có câu trả lời nào đã lưu. Đề sẽ không được tính điểm.')) return;
  api('discard', { id: ST.exam.id }).then(function () { store(draftKey(ST.exam.id), null); ST.active = null; ST.exam = null; toast('Đã hủy đề'); return refreshState(); }).then(function () { go('home'); })
    .catch(function (er) { toast(er.message); });
}
function setBusy(b) { ['#x_save', '#x_sub'].forEach(function (s) { var e = $(s); if (e) e.disabled = b; }); }
function saveExam() {
  var ex = ST.exam;
  if (!ST.user.admin && ex.saves >= MAXA && !confirm('Bạn đã dùng hết ' + MAXA + ' lần lưu. Lưu thêm sẽ TỰ ĐỘNG chấm điểm và nộp bài, không thể làm lại. Tiếp tục?')) return;
  setBusy(true);
  api('save', { id: ex.id, answers: ex.answers, seconds: elapsed() }).then(function (j) {
    if (j.finished) return finishExam(j);
    ex.saves = j.saves; ST.active.saves = j.saves; ST.active.answers = Object.assign({}, ex.answers); ST.active.seconds = Math.round(elapsed());
    $('#sv').textContent = 'Đã lưu ' + j.saves + (ST.user.admin ? ' lần (không giới hạn)' : '/' + MAXA + ' lần');
    toast('Đã lưu bài (lần ' + j.saves + (ST.user.admin ? ')' : '/' + MAXA + ')') + (!ST.user.admin && j.saves >= MAXA ? ' – đây là lần lưu cuối, lần lưu tiếp theo sẽ tự động nộp bài' : '')); setBusy(false);
  }).catch(function (e) { toast(e.message); setBusy(false); });
}
function submitExam() {
  var ex = ST.exam, blank = ex.qids.filter(function (id) { return !String(ex.answers[id] || '').trim(); }).length;
  if (!confirm((blank ? 'Còn ' + blank + ' câu chưa trả lời. ' : '') + 'Nộp bài và chấm điểm? Sau khi nộp bạn không thể làm lại đề này.')) return;
  setBusy(true);
  api('submit', { id: ex.id, answers: ex.answers, seconds: elapsed() }).then(finishExam).catch(function (e) { toast(e.message); setBusy(false); });
}
function finishExam(j) {
  var ex = ST.exam; stopTimer(); store(draftKey(ex.id), null);
  ST.active = null; ST.exam = null;
  ST.history.push({ id: j.id, time: j.time, week: j.week, score: j.score, correct: j.correct, total: j.total, seconds: j.seconds, detail: j.detail });
  renderResult(j);
}
function renderResult(j) {
  var html = '<div class="card center"><div class="mut">' + wkLabel(j.week) + (j.auto ? ' · bài được tự động nộp do đã lưu quá ' + MAXA + ' lần' : '') + '</div><div class="score">' + fmtNum(j.score, 1) + '/100</div><div>Đúng ' + j.correct + '/' + j.total + ' câu · thời gian làm bài ' + fmtTime(j.seconds) + '</div>' +
    '<p><button class="btn" id="r_home">Về trang chọn tuần</button> <button class="btn sec" id="r_rank">Xem xếp hạng</button></p></div>' +
    '<div class="card"><h2>Đáp án và lời giải chi tiết</h2><p class="mut">Mỗi câu hiển thị công thức, thay số, kết quả và giải thích. Đề đã nộp không thể làm lại; bạn có thể xem lại trong mục Lịch sử làm bài.</p>' + filterBar() + '</div><div id="rv">' + reviewHtml(j.detail, false) + '</div>';
  app.innerHTML = html; setNav();
  $('#r_home').onclick = function () { go('home'); };
  $('#r_rank').onclick = function () { if (j.week >= 200) { go('chapter'); } else if (j.week >= 100) { ST.mixMode = j.week; go('mix'); } else { ST.rankWeek = j.week; go('rank'); } };
  bindFilter(j.detail, '#rv');
  window.scrollTo(0, 0);
}
function filterBar() { return '<div class="seg" id="flt"><button class="on" data-f="all">Tất cả câu</button><button data-f="wrong">Chỉ câu sai / bỏ trống</button></div>'; }
function bindFilter(detail, sel) {
  var bar = $('#flt'); if (!bar) return;
  bar.onclick = function (e) { var f = e.target.getAttribute('data-f'); if (!f) return; bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === e.target); }); $(sel).innerHTML = reviewHtml(detail, f === 'wrong'); hydrate(); };
  hydrate();
}
/* Hiển thị công thức kiểu toán học: biến in nghiêng, chỉ số dưới/trên */
var SUBS = { kd: 1, ke: 1, kn: 1, kp: 1, ks: 1, rf: 1, rm: 1, rd: 1, re: 1, rdt: 1, we: 1, wd: 1, wp: 1, wn: 1, Cb: 1, Vb: 1, Dp: 1, Pp: 1, Pn: 1, At: 1, Vt: 1, Tn: 1, CFt: 2, Clk: 1, Cdh: 1 };
function fmtMath(txt) {
  var parts = String(txt).split(/(\^\([^)]*\)|\^[−-]?[A-Za-z0-9]+)/);
  return parts.map(function (seg) {
    if (seg.charAt(0) === '^') return '<sup>' + esc(seg.slice(1).replace(/^\(|\)$/g, '')) + '</sup>';
    var out = '', last = 0, re = /[\p{L}\p{N}_*]+/gu, m;
    while ((m = re.exec(seg))) { out += esc(seg.slice(last, m.index)) + mathTok(m[0]); last = m.index + m[0].length; }
    return out + esc(seg.slice(last));
  }).join('');
}
function mathTok(t) {
  if (!/^[A-Za-z0-9_*]+$/.test(t) || /^\d+$/.test(t)) return esc(t);
  var star = ''; if (/\*$/.test(t)) { star = '<sup>*</sup>'; t = t.slice(0, -1); } if (!t) return '*';
  var m;
  if ((m = /^([A-Za-z]+)_([A-Za-z0-9]+)$/.exec(t))) return '<i>' + m[1] + '</i><sub>' + m[2] + '</sub>' + star;
  if (SUBS[t]) { var k = SUBS[t]; return '<i>' + t.slice(0, k) + '</i><sub>' + t.slice(k) + '</sub>' + star; }
  if ((m = /^([A-Za-z]{1,2})(\d)$/.exec(t))) return '<i>' + m[1] + '</i><sub>' + m[2] + '</sub>' + star;
  if (/^[A-Za-z]$/.test(t)) return '<i>' + t + '</i>' + star;
  return esc(t) + star;
}
function fmtMathBlock(txt) { return String(txt).split('\n').map(function (l) { return '<div>' + fmtMath(l) + '</div>'; }).join(''); }
function solHtml(txt) {
  var names = { 'CT': 'Công thức', 'TS': 'Thay số', 'KQ': 'Kết quả', 'GT': 'Giải thích' }, out = '';
  String(txt).split('\n').forEach(function (l) { var m = /^(CT|TS|KQ|GT): ?(.*)$/.exec(l); if (m) out += '<div class="sl ' + m[1] + '"><b>' + names[m[1]] + '</b><span>' + fmtMath(m[2]) + '</span></div>'; else if (l.trim()) out += '<div class="sl"><span>' + esc(l) + '</span></div>'; });
  return out;
}
var SOLS = null;
function loadSols() { return SOLS ? Promise.resolve(SOLS) : fetch('solutions.json').then(function (r) { return r.json(); }).then(function (j) { SOLS = j; return j; }); }
function hex2buf(h) { var b = new Uint8Array(h.length / 2); for (var i = 0; i < b.length; i++) b[i] = parseInt(h.substr(i * 2, 2), 16); return b; }
function decrypt(b64, keyHex) {
  var raw = Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); });
  return crypto.subtle.importKey('raw', hex2buf(keyHex), 'AES-GCM', false, ['decrypt']).then(function (k) {
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, k, raw.slice(12));
  }).then(function (buf) { return new TextDecoder().decode(buf); });
}
function hydrate() {
  var els = app.querySelectorAll('.exp[data-q]:not([data-done])'); if (!els.length) return;
  loadSols().then(function (S) {
    els.forEach(function (el) {
      el.setAttribute('data-done', '1');
      var enc = S[el.getAttribute('data-q')], key = el.getAttribute('data-k');
      if (!enc || !key) { el.innerHTML = '<span class="mut">Chưa có lời giải cho câu này.</span>'; return; }
      decrypt(enc, key).then(function (t) { el.innerHTML = solHtml(t); }).catch(function () { el.innerHTML = '<span class="mut">Không giải mã được lời giải.</span>'; });
    });
  }).catch(function () { els.forEach(function (el) { el.innerHTML = '<span class="mut">Không tải được lời giải (solutions.json).</span>'; }); });
}
function reviewHtml(detail, onlyWrong) {
  var list = detail.map(function (d, i) { return { d: d, i: i }; }).filter(function (x) { return !onlyWrong || !x.d.ok; });
  if (!list.length) return '<div class="card">Bạn trả lời đúng tất cả các câu. Tuyệt vời!</div>';
  return list.map(function (x) {
    var d = x.d, q = findQuestion(d.q), opts = '';
    if (q && q.type === 'mcc') return window.MCC.reviewHtml(d, x.i + 1);
    if (q && q.type === 'mcq') opts = '<div class="ropts">' + q.options.map(function (o, j) { var cls = L[j] === d.k ? 'k' : (L[j] === String(d.a).toUpperCase() ? 'w' : ''); return '<div class="ro ' + cls + '"><b>' + L[j] + '.</b> ' + esc(o) + '</div>'; }).join('') + '</div>';
    return '<div class="q ' + (d.ok ? 'ok' : 'bad') + '"><div class="qh"><span class="n">Câu ' + (x.i + 1) + '</span><span class="tag ' + (d.ok ? 'ok' : 'bad') + '">' + (d.ok ? '✓ Đúng' : (d.a ? '✗ Sai' : '✗ Bỏ trống')) + '</span></div><div class="qt">' + esc(q ? q.text : d.q) + '</div>' + opts +
      '<div class="ans"><div>Bạn trả lời: <b>' + esc(ansText(q, d)) + '</b></div>' + (d.ok ? '' : '<div>Đáp án đúng: <b>' + esc(keyText(q, d)) + '</b></div>') + '</div>' +
      '<div class="exp" data-q="' + esc(d.q) + '" data-k="' + esc(d.s || '') + '"><span class="mut">Đang tải lời giải…</span></div></div>';
  }).join('');
}

/* ---------------- Lịch sử ---------------- */
function renderHistory() {
  var h = ST.history.slice().sort(function (a, b) { return a.time < b.time ? 1 : -1; });
  if (!h.length) { app.innerHTML = '<h1>Lịch sử làm bài</h1><div class="card">Bạn chưa làm bài ôn tập nào.</div>'; return; }
  var avg = h.reduce(function (s, a) { return s + a.score; }, 0) / h.length;
  var cor = h.reduce(function (s, a) { return s + a.correct; }, 0), tot = h.reduce(function (s, a) { return s + a.total; }, 0);
  var html = '<h1>Lịch sử làm bài</h1><div class="stats"><div class="stat">Số lượt làm<b>' + h.length + '</b></div><div class="stat">Điểm trung bình<b>' + fmtNum(avg, 1) + '</b></div><div class="stat">Tỷ lệ làm đúng<b>' + fmtNum(cor / tot * 100, 1) + '%</b></div><div class="stat">Số đề đã nộp<b>' + h.length + '</b></div></div>';
  var byW = {}; h.forEach(function (a) { (byW[a.week] = byW[a.week] || []).push(a); });
  html += '<div class="card"><h2>Theo từng tuần</h2><table><tr><th>Tuần</th><th>Số lượt</th><th>Điểm TB</th><th>Cao nhất</th><th>% đúng</th></tr>' +
    Object.keys(byW).sort(function (a, b) { return a - b; }).map(function (w) {
      var l = byW[w], c = l.reduce(function (s, a) { return s + a.correct; }, 0), t = l.reduce(function (s, a) { return s + a.total; }, 0);
      return '<tr><td>' + wkLabel(Number(w)) + '</td><td>' + l.length + '</td><td>' + fmtNum(l.reduce(function (s, a) { return s + a.score; }, 0) / l.length, 1) + '</td><td>' + fmtNum(Math.max.apply(null, l.map(function (a) { return a.score; })), 1) + '</td><td>' + fmtNum(c / t * 100, 1) + '%</td></tr>';
    }).join('') + '</table></div>';
  html += '<div class="card"><h2>Các đề đã nộp</h2><table><tr><th>Nộp lúc</th><th>Tuần</th><th>Điểm</th><th>Đúng</th><th>Thời lượng</th><th></th></tr>' +
    h.map(function (a, i) { return '<tr><td>' + esc(fmtDate(a.time)) + '</td><td>' + wkLabel(a.week) + '</td><td><b>' + fmtNum(a.score, 1) + '</b></td><td>' + a.correct + '/' + a.total + '</td><td>' + fmtTime(a.seconds) + '</td><td><button class="link" data-i="' + i + '">Xem đáp án và lời giải</button></td></tr>'; }).join('') + '</table></div>';
  // câu sai (theo lần làm gần nhất của từng câu)
  var latest = {}; ST.history.slice().sort(function (a, b) { return a.time < b.time ? -1 : 1; }).forEach(function (a) { (a.detail || []).forEach(function (d) { var o = latest[d.q] || (latest[d.q] = { wrong: 0, last: null }); if (!d.ok) o.wrong++; o.last = d; }); });
  var wrongs = Object.keys(latest).filter(function (k) { return !latest[k].last.ok; });
  html += '<div class="card"><h2>Các câu làm sai (' + wrongs.length + ')</h2><p class="mut">Hiển thị các câu mà lần làm gần nhất của bạn vẫn sai.</p>' +
    (wrongs.length ? reviewHtml(wrongs.map(function (k) { return latest[k].last; }), true) : '<div>Không có câu sai nào – tuyệt vời!</div>') + '</div>';
  app.innerHTML = html; hydrate();
  app.querySelectorAll('button[data-i]').forEach(function (b) {
    b.onclick = function () { var a = h[Number(b.getAttribute('data-i'))]; app.innerHTML = '<p><button class="btn sec" id="h_back">← Quay lại</button></p><div class="card center"><h2>' + wkLabel(a.week) + ' · bài đã nộp</h2><div class="score">' + fmtNum(a.score, 1) + '/100</div><div class="mut">' + esc(fmtDate(a.time)) + ' · ' + fmtTime(a.seconds) + '</div></div>' + reviewHtml(a.detail, false); hydrate(); $('#h_back').onclick = renderHistory; window.scrollTo(0, 0); };
  });
}

/* ---------------- Ôn lý thuyết ---------------- */
function loadTheory() { return ST.theory ? Promise.resolve(ST.theory) : fetch('theory.json').then(function (r) { return r.json(); }).then(function (j) { ST.theory = j; return j; }); }
function renderTheory() {
  var w = ST.theoryWeek || defaultWeek(), tab = ST.theoryTab || 'theory'; ST.theoryWeek = w; ST.theoryTab = tab;
  app.innerHTML = '<h1>Ôn lý thuyết</h1><div class="card"><label>Chọn tuần</label><select id="t_w">' + ST.bank.weeks.map(function (x) { return '<option value="' + x.week + '" ' + (x.week === w ? 'selected' : '') + '>Tuần ' + x.week + ' – ' + esc(x.title) + '</option>'; }).join('') + '</select>' +
    '<div class="seg" id="t_tabs"><button data-t="theory" class="' + (tab === 'theory' ? 'on' : '') + '">1. Lý thuyết</button><button data-t="formulas" class="' + (tab === 'formulas' ? 'on' : '') + '">2. Công thức và ví dụ</button></div></div><div id="t_body">Đang tải…</div>';
  $('#t_w').onchange = function () { ST.theoryWeek = Number(this.value); renderTheory(); };
  $('#t_tabs').onclick = function (e) { var t = e.target.getAttribute('data-t'); if (t) { ST.theoryTab = t; renderTheory(); } };
  loadTheory().then(function (T) {
    var d = T.weeks.filter(function (x) { return x.week === w; })[0], b = $('#t_body'); if (!b) return;
    if (!d) { b.innerHTML = '<div class="card">Chưa có nội dung cho tuần này.</div>'; return; }
    var h = '';
    if (tab === 'theory') {
      h = d.theory.map(function (s) { return '<div class="card"><h2>' + esc(s.h) + '</h2><ul class="pts">' + s.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>'; }).join('');
    } else if (!d.formulas.length) {
      h = '<div class="card">Tuần này là nội dung lý thuyết, không có công thức tính toán. Hãy chuyển sang phần "1. Lý thuyết".</div>';
    } else {
      h = d.formulas.map(function (f, i) {
        var ex = f.example;
        return '<div class="card"><h2>' + (i + 1) + '. ' + esc(f.name) + '</h2><div class="fm">' + fmtMathBlock(f.formula) + '</div>' +
          (f.vars && f.vars.length ? '<ul class="pts vars">' + f.vars.map(function (v) { return '<li>' + fmtMath(v) + '</li>'; }).join('') + '</ul>' : '') +
          (f.note ? '<div class="note">Lưu ý: ' + fmtMath(f.note) + '</div>' : '') +
          (ex ? '<div class="eg"><div class="eg-h">Ví dụ</div><div>' + fmtMath(ex.de) + '</div><ol class="pts">' + (ex.giai || []).map(function (g) { return '<li>' + fmtMath(g) + '</li>'; }).join('') + '</ol><div class="eg-k">' + fmtMath(ex.kq) + '</div></div>' : '') + '</div>';
      }).join('');
    }
    b.innerHTML = h;
  }).catch(function () { var b = $('#t_body'); if (b) b.innerHTML = '<div class="err">Không tải được theory.json</div>'; });
}

/* ---------------- Slide bài giảng (sắp ra mắt) ---------------- */
function renderSlides() {
  app.innerHTML = '<h1>Slide bài giảng</h1><div class="card center" style="padding:40px 20px"><div style="font-size:46px;line-height:1">📚</div><h2 style="margin:14px 0 6px">Coming soon</h2>' +
    '<p class="mut" style="max-width:560px;margin:0 auto">Slide bài giảng các chương của học phần Quản trị tài chính trong DNTM sẽ sớm được cập nhật tại đây. Các bạn quay lại sau nhé!</p></div>';
}

/* ---------------- Ôn theo chương ---------------- */
function renderChapter() {
  var act = ST.active;
  function btn(w, label) {
    var c = weekCfg(w), open = isOpen(c), st = weekStats(w);
    return '<div class="chb"><button class="btn ' + (w >= 300 ? 'sec ' : '') + 'start" data-w="' + w + '" ' + (!(open || ST.user.admin) || act ? 'disabled' : '') + '>' + label + '</button><span class="mut">' + (open ? 'Đã nộp ' + st.n + ' đề' + (st.best != null ? ' · cao nhất ' + fmtNum(st.best, 1) : '') : esc(lockText(c))) + '</span></div>';
  }
  var html = '<h1>Ôn theo chương</h1><p class="mut">Ôn riêng từng chương: phần <b>Lý thuyết</b> gồm 20 câu trắc nghiệm, phần <b>Bài tập</b> gồm 20 câu tính toán điền đáp số (riêng Chương 5 có 1 câu vẽ đồ thị MCC), bốc ngẫu nhiên từ các tuần thuộc chương đó. Quy tắc lưu bài, nộp bài và xem lời giải giống ôn theo tuần.</p>';
  if (act) html += '<div class="card" style="border-color:var(--pri)"><h2>Bạn đang làm dở một đề</h2><div>' + wkLabel(act.week) + ' · đã lưu ' + act.saves + ' lần</div><p><button class="btn" id="h_resume">Tiếp tục làm đề</button></p></div>';
  html += '<div class="grid">' + CHAPTERS.map(function (c) {
    return '<div class="wk"><div class="wk-h"><span class="wk-n">Chương ' + c[0] + '</span><span class="mut">' + c[2] + '</span></div><div class="wk-t">' + esc(c[1]) + '</div>' +
      '<div class="chs">' + btn(200 + c[0], 'Lý thuyết (20 câu)') + (c[0] > 1 ? btn(300 + c[0], c[0] === 5 ? 'Bài tập (19 câu + 1 vẽ đồ thị)' : 'Bài tập (20 câu)') : '<div class="chb"><button class="btn sec" disabled title="Chương 1 không có bài tập tính toán">Bài tập (20 câu)</button><span class="mut">Chương 1 không có bài tập tính toán</span></div>') + '</div></div>';
  }).join('') + '</div>';
  app.innerHTML = html;
  var r = $('#h_resume'); if (r) r.onclick = function () { openExam(); };
  app.querySelectorAll('.start').forEach(function (b) {
    b.onclick = function () {
      var w = Number(b.getAttribute('data-w'));
      if (!window.confirm('Bắt đầu làm đề NGẪU NHIÊN ' + wkLabel(w) + '?\nSau khi bắt đầu, bạn phải hoàn thành và nộp đề này mới được làm đề khác.')) return;
      b.disabled = true; b.textContent = 'Đang tạo đề…';
      api('start', { week: w }).then(function (j) { ST.active = j.active; openExam(); }).catch(function (e) { toast(e.message); refreshState().then(renderChapter); });
    };
  });
}

/* ---------------- Ôn tổng hợp (trộn các chương) ---------------- */
function renderMix(mode) {
  mode = mode || ST.mixMode || 100; ST.mixMode = mode; var act = ST.active;
  function card(w, title, desc) {
    var c = weekCfg(w), open = isOpen(c), st = weekStats(w);
    return '<div class="wk"><div class="wk-h"><span class="wk-n">' + title + '</span><span class="pill ' + (open ? 'open' : 'lock') + '">' + (open ? 'Đang mở' : 'Khóa') + '</span></div><div class="wk-t">20 câu trộn các chương</div><div class="wk-c">' + desc + '</div>' +
      '<div class="wk-m"><span>Đã nộp ' + st.n + ' đề' + (st.best != null ? ' · cao nhất ' + fmtNum(st.best, 1) : '') + '</span><span>' + (open ? 'Mỗi lần bốc đề mới khác nhau' : esc(lockText(c))) + '</span></div>' +
      '<div class="wk-b" style="grid-template-columns:1fr"><button class="btn start" data-w="' + w + '" ' + (!(open || ST.user.admin) || act ? 'disabled' : '') + '>Làm đề ngẫu nhiên</button></div></div>';
  }
  var html = '<h1>Ôn tổng hợp</h1><p class="mut">Hai bộ đề riêng, mỗi đề 20 câu (5 điểm/câu, tổng 100 điểm) được bốc ngẫu nhiên từ <b>tất cả các chương</b>. Quy tắc lưu bài, nộp bài giống ôn theo tuần. Kết quả xếp hạng <b>chung toàn bộ các lớp</b>, tách riêng với bảng xếp hạng theo tuần.</p>';
  if (act) html += '<div class="card" style="border-color:var(--pri)"><h2>Bạn đang làm dở một đề</h2><div>' + wkLabel(act.week) + ' · đã lưu ' + act.saves + ' lần</div><p><button class="btn" id="h_resume">Tiếp tục làm đề</button></p></div>';
  html += '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">' + card(101, 'Tổng hợp lý thuyết', '20 câu trắc nghiệm lý thuyết từ các chương 1–6.') + card(102, 'Tổng hợp tính toán', '20 câu tính toán điền đáp số từ các chương 2–6.') + '</div>' +
    '<h2 style="margin-top:20px">Bảng xếp hạng tổng hợp</h2><div class="card"><div class="seg" id="m_seg"><button data-m="100" class="' + (mode === 100 ? 'on' : '') + '">Cả hai loại đề</button><button data-m="101" class="' + (mode === 101 ? 'on' : '') + '">Lý thuyết</button><button data-m="102" class="' + (mode === 102 ? 'on' : '') + '">Tính toán</button></div>' +
    '<p class="mut">Điểm = trung bình các đề đã nộp. Cùng điểm thì làm ít đề hơn xếp trên.</p><div id="m_t">Đang tải…</div></div>';
  app.innerHTML = html;
  var r = $('#h_resume'); if (r) r.onclick = function () { openExam(); };
  $('#m_seg').onclick = function (e) { var m = e.target.getAttribute('data-m'); if (m) renderMix(Number(m)); };
  app.querySelectorAll('.start').forEach(function (b) {
    b.onclick = function () {
      var w = Number(b.getAttribute('data-w'));
      if (!window.confirm('Bắt đầu làm đề NGẪU NHIÊN ' + wkLabel(w) + '?\nSau khi bắt đầu, bạn phải hoàn thành và nộp đề này mới được làm đề khác.')) return;
      b.disabled = true; b.textContent = 'Đang tạo đề…';
      api('start', { week: w }).then(function (j) { ST.active = j.active; openExam(); }).catch(function (e) { toast(e.message); refreshState().then(function () { renderMix(mode); }); });
    };
  });
  api('leaderboard', { week: mode }).then(function (j) {
    var t = $('#m_t'); if (!t) return;
    if (!j.rows.length) { t.innerHTML = 'Chưa có ai làm đề tổng hợp.'; return; }
    var me = j.rows.filter(function (x) { return x.me; })[0];
    t.innerHTML = (me ? '<p><b>Thứ hạng của bạn: ' + me.rank + '/' + j.rows.length + '</b></p>' : '') +
      '<table><tr><th>Hạng</th><th>Họ tên</th><th>Lớp</th><th>MSV</th><th>Điểm</th><th>Số đề</th></tr>' + j.rows.map(function (x) { return '<tr class="' + (x.me ? 'me' : '') + '"><td>' + x.rank + '</td><td>' + esc(x.name) + '</td><td>' + esc(x.lop) + '</td><td>' + esc(x.msv) + '</td><td>' + fmtNum(x.score, 2) + '</td><td>' + x.exams + '</td></tr>'; }).join('') + '</table>';
  }).catch(function (e) { var t = $('#m_t'); if (t) t.innerHTML = '<div class="err">' + esc(e.message) + '</div>'; });
}

/* ---------------- Bảng xếp hạng ---------------- */
function defaultWeek() {
  var open = ST.bank.weeks.filter(function (w) { return isOpen(weekCfg(w.week)); });
  return (open.length ? open[open.length - 1] : ST.bank.weeks[0]).week;
}
function renderRank(week, lop) {
  week = week || ST.rankWeek || defaultWeek(); lop = lop || ST.rankLop || CLASSES[0]; ST.rankWeek = week; ST.rankLop = lop;
  var html = '<h1>Bảng xếp hạng theo tuần</h1><div class="card"><div class="row"><div><label>Tuần</label><select id="k_w">' + ST.bank.weeks.map(function (w) { return '<option value="' + w.week + '" ' + (w.week === week ? 'selected' : '') + '>Tuần ' + w.week + ' – ' + esc(w.title) + '</option>'; }).join('') + '</select></div>' +
    (ST.user.admin ? '<div><label>Lớp</label><select id="k_l">' + CLASSES.map(function (c) { return '<option ' + (c === lop ? 'selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div>' : '') + '</div>' +
    '<p class="mut">Xếp hạng theo <b>tổng điểm</b> của tất cả các đề đã nộp trong tuần (làm càng nhiều đề, điểm càng cao thì tổng càng lớn). Bằng tổng điểm thì xét điểm trung bình.</p><div id="k_t">Đang tải…</div></div>';
  app.innerHTML = html;
  $('#k_w').onchange = function () { renderRank(Number(this.value), ST.rankLop); };
  var kl = $('#k_l'); if (kl) kl.onchange = function () { renderRank(ST.rankWeek, this.value); };
  api('leaderboard', { week: week, lop: lop }).then(function (j) {
    var t = $('#k_t'); if (!t) return;
    if (!j.rows.length) { t.innerHTML = 'Chưa có ai làm bài trong tuần này (lớp ' + esc(j.lop) + ').'; return; }
    var me = j.rows.filter(function (r) { return r.me; })[0];
    t.innerHTML = (me ? '<p><b>Thứ hạng của bạn: ' + me.rank + '/' + j.rows.length + '</b> (lớp ' + esc(j.lop) + ')</p>' : '') +
      '<div class="tw"><table><tr><th>Hạng</th><th>Họ tên</th><th>MSV</th><th>Tổng điểm</th><th>Điểm TB</th><th>Số đề</th></tr>' + j.rows.map(function (r) { return '<tr class="' + (r.me ? 'me' : '') + '"><td>' + r.rank + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.msv) + '</td><td><b>' + fmtNum(r.total, 1) + '</b></td><td>' + fmtNum(r.score, 2) + '</td><td>' + r.exams + '</td></tr>'; }).join('') + '</table></div>';
  }).catch(function (e) { var t = $('#k_t'); if (t) t.innerHTML = '<div class="err">' + esc(e.message) + '</div>'; });
}

/* ---------------- Quản trị ---------------- */
function toLocalInput(iso) { if (!iso) return ''; var d = new Date(iso), p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); }
function renderAdmin() {
  api('config').then(function (j) {
    ST.config = j.config;
    var html = '<h1>Quản trị: mở / khóa bài tập tuần</h1><div class="card"><p class="mut">Đặt thời điểm mở và đóng cho từng tuần (để trống = không giới hạn). Bỏ chọn "Mở" để khóa hẳn tuần. Giờ hiển thị theo múi giờ máy của bạn.</p>' +
      '<table><tr><th>Tuần</th><th>Mở</th><th>Từ</th><th>Đến</th><th>Ghi chú</th></tr>' + ST.bank.weeks.concat([{ week: 101 }, { week: 102 }], CHAPTERS.map(function (c) { return { week: 200 + c[0] }; }), CHAPTERS.slice(1).map(function (c) { return { week: 300 + c[0] }; })).map(function (w) {
        var c = weekCfg(w.week);
        return '<tr data-w="' + w.week + '"><td>' + wkLabel(w.week) + '</td><td><input type="checkbox" class="a_o" style="width:auto" ' + (c.open ? 'checked' : '') + '></td><td><input type="datetime-local" class="a_f" value="' + toLocalInput(c.from) + '"></td><td><input type="datetime-local" class="a_t" value="' + toLocalInput(c.to) + '"></td><td><input class="a_n" value="' + esc(c.note || '') + '"></td></tr>';
      }).join('') + '</table><p><button class="btn" id="a_save">Lưu cấu hình</button></p></div>';
    app.innerHTML = html;
    $('#a_save').onclick = function () {
      var cfg = [].map.call(app.querySelectorAll('tr[data-w]'), function (tr) {
        var f = tr.querySelector('.a_f').value, t = tr.querySelector('.a_t').value;
        return { week: Number(tr.getAttribute('data-w')), open: tr.querySelector('.a_o').checked, from: f ? new Date(f).toISOString() : '', to: t ? new Date(t).toISOString() : '', note: tr.querySelector('.a_n').value };
      });
      this.disabled = true; var b = this;
      api('setConfig', { config: cfg }).then(function (r) { ST.config = r.config; toast('Đã lưu cấu hình'); }).catch(function (e) { toast(e.message); }).then(function () { b.disabled = false; });
    };
  }).catch(function (e) { app.innerHTML = '<div class="err">' + esc(e.message) + '</div>'; });
}

/* ---------------- Khởi động ---------------- */
/* Chống sao chép nội dung (trừ ô nhập liệu) */
(function () {
  var inField = function (e) { var t = e.target; return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable); };
  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (!inField(e)) { e.preventDefault(); if (ev === 'copy' || ev === 'cut') toast('Nội dung ôn tập không cho phép sao chép.'); } });
  });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 's', 'p', 'u'].indexOf(k) >= 0 && !inField(e)) { e.preventDefault(); }
  });
})();
function boot() {
  fetch('questions.json').then(function (r) { return r.json(); }).then(function (b) {
    ST.bank = b; ST.qmap = {}; b.weeks.forEach(function (w) { w.questions.forEach(function (q) { ST.qmap[q.id] = q; }); });
    var s = store('qttc_session');
    if (s && s.token && Date.now() - s.t < 5.5 * 3600 * 1000) {
      ST.token = s.token; ST.user = s.user;
      return api('config').then(function (j) { ST.config = j.config; return afterLogin(); }).catch(function () { logout(true); });
    }
    renderLogin();
  }).catch(function () { app.innerHTML = '<div class="err">Không tải được dữ liệu đề (questions.json).</div>'; });
}
boot();
})();
