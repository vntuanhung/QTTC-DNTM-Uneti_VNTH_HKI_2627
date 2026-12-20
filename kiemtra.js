/* Kiểm tra đầu giờ tuần 14 – giao diện + giám sát toàn màn hình (v26.06) */
(function () {
'use strict';
var Q = window.QT; if (!Q) return;
var esc = Q.esc, T = 'Kiểm tra đầu giờ tuần 14';
var K = null; // bài đang làm: {q, answers, deadline, viol, max, busy, lastV, saveT}

/* ---------- CSS ---------- */
var css = document.createElement('style');
css.textContent =
  '#kt-pop{position:fixed;z-index:60;padding:10px 16px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--glass-b,rgba(0,0,0,.1));box-shadow:0 10px 30px rgba(0,0,0,.18);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);font-weight:600;font-size:14px;cursor:pointer;white-space:nowrap;display:none;color:inherit}' +
  '#kt-pop:hover{color:var(--pri,#2563eb)}#kt-pop small{display:block;font-weight:400;opacity:.7;font-size:12px;margin-top:2px}' +
  '.kt-intro{max-width:640px;margin:0 auto;text-align:center}.kt-intro h1{margin:.2em 0}.kt-big{font-size:18px;font-weight:600;margin:14px 0}' +
  '.kt-rules{text-align:left;margin:16px auto;max-width:520px;line-height:1.6}.kt-rules li{margin:4px 0}' +
  '#kt-ov{position:fixed;inset:0;z-index:9000;overflow:auto;background:var(--bg,#eef2f7);padding:18px 16px 60px;user-select:none;-webkit-user-select:none}' +
  'html.xmas #kt-ov{background:#0d1b2e}' +
  '#kt-ov .kt-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:860px;margin:0 auto 14px;padding:10px 16px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--glass-b,rgba(0,0,0,.1));backdrop-filter:blur(18px)}' +
  '#kt-ov .kt-t{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums}#kt-ov .kt-t.low{color:#d92d20}' +
  '#kt-ov .card{max-width:860px;margin:0 auto 14px}.kt-stem{line-height:1.65;font-size:15.5px}' +
  '.kt-part{display:grid;grid-template-columns:1fr 220px;gap:10px;align-items:center;padding:10px 0;border-top:1px dashed var(--glass-b,rgba(0,0,0,.12))}' +
  '.kt-part .u{display:flex;align-items:center;gap:6px}.kt-part input{flex:1;min-width:0}.kt-part .u span{white-space:nowrap;opacity:.75;font-size:13px}' +
  '@media(max-width:620px){.kt-part{grid-template-columns:1fr}}' +
  '#kt-warn{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;background:rgba(10,15,25,.72);backdrop-filter:blur(8px);padding:16px}' +
  '#kt-warn .box{max-width:480px;background:var(--card,#fff);border-radius:20px;padding:24px;text-align:center;border:2px solid #d92d20;color:inherit}' +
  'html.xmas #kt-warn .box{background:#16263d;color:#fff}#kt-warn h2{color:#d92d20;margin:.2em 0 .5em}' +
  '.kt-tbl{width:100%;border-collapse:collapse;font-size:13.5px}.kt-tbl th,.kt-tbl td{padding:6px 8px;border-bottom:1px solid var(--glass-b,rgba(0,0,0,.08));text-align:left}' +
  '.kt-st{padding:2px 8px;border-radius:99px;font-size:12px;font-weight:700}.kt-st.DANG_LAM{background:#fff3c4;color:#8a5a00}.kt-st.DA_NOP{background:#d1fadf;color:#05603a}.kt-st.DINH_CHI{background:#fee4e2;color:#b42318}';
document.head.appendChild(css);

/* ---------- Pop-up khi rê chuột lên tab "Kiểm tra" ---------- */
var pop = document.createElement('div'); pop.id = 'kt-pop';
pop.innerHTML = T + '<small>15 phút · nhấn để vào làm bài</small>';
document.body.appendChild(pop);
var hideT;
function showPop(btn) { clearTimeout(hideT); var r = btn.getBoundingClientRect(); pop.style.display = 'block'; pop.style.top = (r.bottom + 8) + 'px'; pop.style.left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, r.left + r.width / 2 - pop.offsetWidth / 2)) + 'px'; }
function hidePop() { hideT = setTimeout(function () { pop.style.display = 'none'; }, 250); }
var nav = document.getElementById('nav');
nav.addEventListener('mouseover', function (e) { var b = e.target.closest('[data-t="test"]'); if (b) showPop(b); });
nav.addEventListener('mouseout', function (e) { if (e.target.closest('[data-t="test"]')) hidePop(); });
nav.addEventListener('scroll', function () { pop.style.display = 'none'; });
pop.addEventListener('mouseenter', function () { clearTimeout(hideT); });
pop.addEventListener('mouseleave', hidePop);
pop.addEventListener('click', function () { pop.style.display = 'none'; Q.go('test'); });

/* ---------- Trang Kiểm tra ---------- */
function stLabel(s) { return s === 'DANG_LAM' ? 'Đang làm' : s === 'DA_NOP' ? 'Đã nộp' : s === 'DINH_CHI' ? 'Bị đình chỉ' : s; }
function fmtD(x) { return x ? Q.fmtDate(x) : ''; }
function num(x) { return Number(x).toLocaleString('vi-VN', { maximumFractionDigits: 2 }); }

function render(app) {
  app.innerHTML = '<div class="card"><p class="mut">Đang tải…</p></div>';
  Q.api('ktInfo').then(function (j) {
    var m = j.mine, adm = Q.ST.user.admin, h = '<h1>Kiểm tra</h1>';
    h += '<div class="card"><h2>' + T + '</h2><p class="mut">Nội dung tuần 13 · 1 câu tính toán ngẫu nhiên · ' + j.minutes + ' phút · làm 1 lần</p>';
    if (m && m.status !== 'DANG_LAM') {
      h += '<p class="kt-big">Bạn đã làm bài: <b>' + num(m.score) + '/10 điểm</b> · đúng ' + m.right + '/' + m.parts + ' ý' + (m.status === 'DINH_CHI' ? ' · <span class="kt-st DINH_CHI">Bị đình chỉ do vi phạm</span>' : '') + '</p><p class="mut">Nộp lúc ' + esc(fmtD(m.submittedAt)) + '</p>';
      if (adm) h += '<p><button class="btn" id="kt_go">Làm thử lại (giảng viên)</button></p>';
    } else if (m) {
      h += '<p class="kt-big" style="color:#d92d20">Bạn đang có bài làm dở.</p><p>Việc rời khỏi bài đã được ghi nhận là vi phạm (' + m.viol + '/' + m.max + '). Thời gian vẫn tiếp tục tính.</p><p><button class="btn" id="kt_go">Quay lại làm bài</button></p>';
    } else if (!j.isOpen && !adm) {
      h += '<p class="kt-big">Bài kiểm tra chưa mở.</p>' + (j.cfg.from ? '<p class="mut">Mở lúc ' + esc(fmtD(j.cfg.from)) + '</p>' : '<p class="mut">Giảng viên sẽ mở bài trên lớp.</p>');
    } else {
      h += '<p><button class="btn" id="kt_intro">Vào làm bài</button>' + (adm && !j.isOpen ? ' <span class="mut">(đang khóa với sinh viên – giảng viên vẫn làm thử được)</span>' : '') + '</p>';
    }
    h += '</div>';
    if (adm) h += '<div class="card" id="kt_adm"><p class="mut">Đang tải bảng quản trị…</p></div>';
    app.innerHTML = h;
    var b = document.getElementById('kt_intro'); if (b) b.onclick = function () { intro(app); };
    b = document.getElementById('kt_go'); if (b) b.onclick = function () { begin(app, m && m.status === 'DANG_LAM'); };
    if (adm) admin();
  }).catch(function (e) { app.innerHTML = '<div class="card"><p>' + esc(e.message) + '</p></div>'; });
}

function intro(app) {
  app.innerHTML = '<div class="card kt-intro"><h1>' + T + '</h1>' +
    '<p class="kt-big">Thời gian làm bài: 15 phút, không được mở tài liệu hay thoát tab</p>' +
    '<ul class="kt-rules"><li>Mỗi sinh viên nhận <b>1 câu ngẫu nhiên</b> (3–4 ý), tổng 10 điểm; chỉ được làm <b>1 lần</b>.</li>' +
    '<li>Khi bấm <b>Làm bài</b>, trang web chuyển sang <b>toàn màn hình</b>. Không thoát toàn màn hình, không chuyển tab/cửa sổ, không tải lại hay đóng trang.</li>' +
    '<li>Lần vi phạm đầu tiên: hiện cảnh báo. <b>Vi phạm lần thứ 2: bài tự động nộp, bạn bị đình chỉ và bị đăng xuất khỏi web.</b></li>' +
    '<li>Bài làm được lưu tự động. Hết 15 phút hệ thống tự nộp.</li>' +
    '<li>Đáp số làm tròn 2 chữ số thập phân; dùng dấu phẩy hoặc dấu chấm thập phân đều được; ý tính % nhập số phần trăm (ví dụ 7,84).</li></ul>' +
    '<p><button class="btn sec" id="kt_back">Quay lại</button> <button class="btn" id="kt_go">Làm bài</button></p></div>';
  document.getElementById('kt_back').onclick = function () { Q.go('test'); };
  document.getElementById('kt_go').onclick = function () {
    begin(app, false);
  };
}

/* ---------- Toàn màn hình ---------- */
function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
function fsOk() { var d = document.documentElement; return !!(d.requestFullscreen || d.webkitRequestFullscreen); }
function enterFs() { var d = document.documentElement; try { var p = d.requestFullscreen ? d.requestFullscreen({ navigationUI: 'hide' }) : d.webkitRequestFullscreen(); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
function exitFs() { try { if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { } }

function begin(app, resume) {
  enterFs(); // phải gọi ngay trong sự kiện bấm nút
  Q.api('ktStart', {}).then(function (j) {
    if (j.kicked) return kicked();
    K = { q: j.q, answers: j.answers || {}, deadline: Date.now() + j.remainMs, viol: j.mine.viol, max: j.mine.max, busy: false, lastV: 0 };
    try { localStorage.setItem('qttc_kt_' + Q.ST.user.msv, JSON.stringify(K.answers)); } catch (e) { }
    drawExam(); watch(true);
    if (resume && K.viol > 0) warn('Bạn đã rời khỏi bài làm trước đó.', true);
  }).catch(function (e) { exitFs(); Q.toast(e.message); Q.go('test'); });
}

function drawExam() {
  var q = K.q, ov = document.getElementById('kt-ov');
  if (!ov) { ov = document.createElement('div'); ov.id = 'kt-ov'; document.body.appendChild(ov); }
  var h = '<div class="kt-bar"><div><b>' + T + '</b><div class="mut" id="kt_sv">Bài làm được lưu tự động · Vi phạm: ' + K.viol + '/' + K.max + '</div></div><div class="kt-t" id="kt_t">15:00</div><button class="btn" id="kt_sub">Nộp bài</button></div>';
  h += '<div class="card"><div class="mut" style="margin-bottom:6px">Câu ' + q.n + ' – ' + esc(q.title) + '</div><div class="kt-stem">' + esc(q.stem) + '</div></div><div class="card">';
  q.parts.forEach(function (p) {
    h += '<div class="kt-part"><div><b>' + p.l + ')</b> ' + esc(p.q) + ' <span class="mut">(' + num(p.pts) + ' điểm)</span></div><div class="u"><input inputmode="decimal" autocomplete="off" data-l="' + p.l + '" value="' + esc(K.answers[p.l] || '') + '"><span>' + esc(p.u) + '</span></div></div>';
  });
  h += '</div><p class="mut" style="max-width:860px;margin:0 auto">Đơn vị tiền: triệu đồng (trừ khi ghi khác). Làm tròn 2 chữ số thập phân.</p>';
  ov.innerHTML = h;
  ov.querySelectorAll('input[data-l]').forEach(function (i) { i.oninput = function () { K.answers[i.getAttribute('data-l')] = i.value; local(); autosave(); }; });
  document.getElementById('kt_sub').onclick = function () {
    var blank = K.q.parts.filter(function (p) { return !String(K.answers[p.l] || '').trim(); }).length;
    ask((blank ? 'Còn <b>' + blank + ' ý</b> chưa làm. ' : '') + 'Nộp bài? Sau khi nộp không thể làm lại.', function () { submit(false); });
  };
  tick(); K.timer = setInterval(tick, 500);
}
function local() { try { localStorage.setItem('qttc_kt_' + Q.ST.user.msv, JSON.stringify(K.answers)); } catch (e) { } }
function autosave() { clearTimeout(K.saveT); K.saveT = setTimeout(function () { if (K) Q.api('ktSave', { answers: K.answers }).catch(function () { }); }, 3000); }
function tick() {
  if (!K) return; var left = Math.max(0, (K.deadline - Date.now()) / 1000), el = document.getElementById('kt_t');
  if (el) { el.textContent = Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'); el.classList.toggle('low', left < 60); }
  if (left <= 0 && !K.busy) submit(true);
}

function submit(auto) {
  if (!K || K.busy) return; K.busy = true;
  var b = document.getElementById('kt_sub'); if (b) { b.disabled = true; b.textContent = 'Đang nộp…'; }
  Q.api('ktSubmit', { answers: K.answers, auto: auto }).then(function (j) { done(j.mine); })
    .catch(function (e) { K.busy = false; if (b) { b.disabled = false; b.textContent = 'Nộp bài'; } Q.toast('Lỗi nộp bài: ' + e.message + ' – hãy bấm Nộp lại'); });
}
function cleanup() {
  watch(false); if (K) { clearInterval(K.timer); clearTimeout(K.saveT); }
  K = null; var ov = document.getElementById('kt-ov'); if (ov) ov.remove(); var w = document.getElementById('kt-warn'); if (w) w.remove();
  try { localStorage.removeItem('qttc_kt_' + Q.ST.user.msv); } catch (e) { }
  exitFs();
}
function done(m) {
  cleanup();
  Q.go('test');
  Q.toast('Đã nộp bài: ' + num(m.score) + '/10 điểm');
}
function kicked() {
  cleanup();
  var w = document.createElement('div'); w.id = 'kt-warn';
  w.innerHTML = '<div class="box"><h2>Bạn đã bị đình chỉ</h2><p>Bạn đã vi phạm quy chế kiểm tra (rời khỏi màn hình làm bài quá số lần cho phép). Bài làm đã được <b>tự động nộp</b> và ghi nhận vi phạm.</p><p class="mut">Hệ thống sẽ đăng xuất bạn sau <b id="kt_k">5</b> giây…</p></div>';
  document.body.appendChild(w);
  var n = 5, t = setInterval(function () { n--; var e = document.getElementById('kt_k'); if (e) e.textContent = n; if (n <= 0) { clearInterval(t); w.remove(); Q.logout(); Q.toast('Bạn đã bị đình chỉ bài kiểm tra và bị đăng xuất.'); } }, 1000);
}

function ask(msg, yes) { // hộp xác nhận trong trang (confirm() của trình duyệt làm mất focus → bị tính vi phạm)
  var w = document.createElement('div'); w.id = 'kt-warn';
  w.innerHTML = '<div class="box" style="border-color:var(--pri,#2563eb)"><p class="kt-big">' + msg + '</p><p><button class="btn sec" id="kt_no">Làm tiếp</button> <button class="btn" id="kt_yes">Nộp bài</button></p></div>';
  document.body.appendChild(w);
  document.getElementById('kt_no').onclick = function () { w.remove(); };
  document.getElementById('kt_yes').onclick = function () { w.remove(); yes(); };
}

/* ---------- Giám sát ---------- */
function violation(what) {
  if (!K || K.busy) return;
  var now = Date.now(); if (now - K.lastV < 2500) return; K.lastV = now; // gộp các sự kiện xảy ra cùng lúc
  Q.api('ktViolation', { what: what, answers: K.answers }).then(function (j) {
    if (j.kicked) return kicked();
    K.viol = j.mine.viol; var s = document.getElementById('kt_sv'); if (s) s.textContent = 'Bài làm được lưu tự động · Vi phạm: ' + K.viol + '/' + K.max;
    warn(what);
  }).catch(function () { warn(what); });
}
function warn(what, already) {
  if (document.getElementById('kt-warn')) return;
  var w = document.createElement('div'); w.id = 'kt-warn';
  w.innerHTML = '<div class="box"><h2>⚠ Cảnh báo vi phạm (' + K.viol + '/' + K.max + ')</h2><p><b>' + esc(what) + '</b></p><p>Trong thời gian kiểm tra không được thoát toàn màn hình, chuyển tab, mở tài liệu hay đóng trang.</p><p><b>Nếu tiếp tục vi phạm, bài sẽ tự động nộp và bạn sẽ bị đăng xuất khỏi web.</b></p><p><button class="btn" id="kt_ok">Tôi đã hiểu – quay lại làm bài</button></p></div>';
  document.body.appendChild(w);
  document.getElementById('kt_ok').onclick = function () { enterFs(); w.remove(); K && (K.lastV = Date.now()); };
}
function onFs() { if (K && !fsEl() && fsOk()) violation('Thoát chế độ toàn màn hình'); }
function onVis() { if (K && document.hidden) violation('Chuyển sang tab/ứng dụng khác'); }
function onBlur() { setTimeout(function () { if (K && !document.hasFocus() && !document.hidden) violation('Rời khỏi cửa sổ làm bài'); }, 300); }
function onKey(e) {
  if (!K) return;
  var k = e.key;
  if (k === 'F11' || k === 'F5' || k === 'F12' || (e.ctrlKey || e.metaKey) && /^[rwtnpcuslf]$/i.test(k) || e.altKey && k === 'Tab') {
    e.preventDefault(); e.stopPropagation();
    if (k === 'F11') violation('Bấm F11 để thoát toàn màn hình');
  }
}
function onBefore(e) { if (K && !K.busy) { e.preventDefault(); e.returnValue = 'Bạn đang làm bài kiểm tra. Rời trang sẽ bị tính là vi phạm.'; return e.returnValue; } }
function onHide() {
  if (!K || K.busy) return;
  try {
    var body = JSON.stringify({ action: 'ktViolation', token: Q.ST.token, what: 'Đóng hoặc tải lại trang khi đang làm bài', answers: K.answers });
    navigator.sendBeacon(Q.cfg().API_URL, new Blob([body], { type: 'text/plain;charset=utf-8' }));
  } catch (e) { }
}
function block(e) { if (K) e.preventDefault(); }
function watch(on) {
  var f = on ? 'addEventListener' : 'removeEventListener';
  document[f]('fullscreenchange', onFs); document[f]('webkitfullscreenchange', onFs);
  document[f]('visibilitychange', onVis); window[f]('blur', onBlur);
  window[f]('keydown', onKey, true); window[f]('beforeunload', onBefore); window[f]('pagehide', onHide);
  ['copy', 'cut', 'paste', 'contextmenu'].forEach(function (t) { document[f](t, block, true); });
}

/* Sau khi đăng nhập: nếu đang có bài kiểm tra dở thì chuyển thẳng tới tab Kiểm tra */
function check() { Q.api('ktInfo').then(function (j) { if (j.mine && j.mine.status === 'DANG_LAM') Q.go('test'); }).catch(function () { }); }

/* ---------- Quản trị (giảng viên) ---------- */
function toLocal(iso) { if (!iso) return ''; var d = new Date(iso); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); }
function admin(op) {
  var box = document.getElementById('kt_adm'); if (!box) return;
  Q.api('ktAdmin', op || {}).then(function (j) {
    var c = j.cfg, rows = j.rows, nd = rows.filter(function (r) { return r.status !== 'DANG_LAM'; });
    var avg = nd.length ? nd.reduce(function (s, r) { return s + (r.score || 0); }, 0) / nd.length : 0;
    var h = '<h2>Quản trị bài kiểm tra</h2><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:end">' +
      '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="ka_open" ' + (c.open ? 'checked' : '') + '> Mở cho sinh viên</label>' +
      '<div><div class="mut">Từ</div><input type="datetime-local" id="ka_from" value="' + toLocal(c.from) + '"></div>' +
      '<div><div class="mut">Đến</div><input type="datetime-local" id="ka_to" value="' + toLocal(c.to) + '"></div>' +
      '<button class="btn" id="ka_save">Lưu</button> <button class="btn sec" id="ka_ref">Làm mới</button></div>' +
      '<p class="mut">Đã làm: ' + rows.length + ' · Đã nộp: ' + nd.length + ' · Điểm TB: ' + num(avg) + ' · Bị đình chỉ: ' + rows.filter(function (r) { return r.status === 'DINH_CHI'; }).length + '</p>';
    var lop = {}; rows.forEach(function (r) { lop[r.lop] = 1; });
    h += '<div style="overflow-x:auto"><table class="kt-tbl"><tr><th>MSV</th><th>Họ tên</th><th>Lớp</th><th>Câu</th><th>Trạng thái</th><th>Điểm</th><th>Vi phạm</th><th></th></tr>';
    rows.sort(function (a, b) { return a.lop < b.lop ? -1 : a.lop > b.lop ? 1 : a.name.localeCompare(b.name, 'vi'); }).forEach(function (r) {
      var lg = r.log.map(function (x) { return fmtD(x.t) + ': ' + x.e; }).join('\n');
      h += '<tr><td>' + esc(r.msv) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.lop) + '</td><td>' + r.n + '</td><td><span class="kt-st ' + r.status + '">' + stLabel(r.status) + '</span></td><td>' + (r.score == null ? '' : num(r.score)) + '</td><td title="' + esc(lg) + '">' + r.viol + (r.viol ? ' ⓘ' : '') + '</td><td><button class="link" data-reset="' + esc(r.msv) + '">Cho làm lại</button></td></tr>';
    });
    h += '</table></div><p class="mut">Rê chuột vào cột Vi phạm để xem nhật ký. Toàn bộ dữ liệu nằm ở tab <b>KiemTra</b> trong Google Sheet.</p>';
    box.innerHTML = h;
    document.getElementById('ka_save').onclick = function () {
      var f = document.getElementById('ka_from').value, t = document.getElementById('ka_to').value;
      admin({ op: 'setCfg', cfg: { open: document.getElementById('ka_open').checked, from: f ? new Date(f).toISOString() : '', to: t ? new Date(t).toISOString() : '' } });
      Q.toast('Đã lưu cấu hình bài kiểm tra');
    };
    document.getElementById('ka_ref').onclick = function () { admin(); };
    box.querySelectorAll('[data-reset]').forEach(function (b) { b.onclick = function () { var m = b.getAttribute('data-reset'); if (confirm('Xóa bài làm của ' + m + ' để sinh viên làm lại?')) admin({ op: 'reset', msv: m }); }; });
  }).catch(function (e) { box.innerHTML = '<p>' + esc(e.message) + '</p>'; });
}

window.KT = { render: render, check: check };
})();
