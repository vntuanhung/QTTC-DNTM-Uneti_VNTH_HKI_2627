/* Tab "150 bài ôn tập": lưu ý chung + tra cứu hướng dẫn dạng và đáp án từng bài (v26.07) */
(function () {
'use strict';
var D = window.ON150; if (!D) return;
var css = document.createElement('style');
css.textContent =
  '.o150 .bk-note{margin:10px 0;padding:10px 14px;border-left:4px solid var(--pri,#2563eb);border-radius:10px;background:var(--field,rgba(37,99,235,.06))}' +
  '.o150 .bk-note p{margin:.3em 0}.o150 ul{margin:.4em 0;padding-left:1.3em}.o150 li{margin:.25em 0;line-height:1.55}' +
  '.o150-search{display:flex;flex-wrap:wrap;gap:10px;align-items:end}.o150-search label{display:block;font-size:13px;opacity:.75;margin-bottom:4px}' +
  '.o150-search input,.o150-search select{min-width:120px}.o150-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}' +
  '.o150-chips button{border:1px solid var(--glass-b,rgba(0,0,0,.12));background:var(--field,rgba(255,255,255,.5));border-radius:99px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer;color:inherit}' +
  '.o150-chips button.on{background:var(--pri,#2563eb);color:#fff;border-color:transparent}' +
  '.o150-ans{width:100%;border-collapse:collapse;margin-top:6px}.o150-ans td,.o150-ans th{padding:9px 10px;border-bottom:1px solid var(--glass-b,rgba(0,0,0,.08));text-align:left;vertical-align:top}' +
  '.o150-ans th{width:90px;white-space:nowrap}.o150-ans td{font-variant-numeric:tabular-nums}' +
  '.o150-nav{display:flex;justify-content:space-between;gap:8px;margin-top:12px}' +
  '.o150 h3{margin:.2em 0 .4em}';
document.head.appendChild(css);

var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var sel = { t: 0, b: 0 };

function parse(s) {
  var m = /^\s*(\d{1,2})\s*[.,\-\/ ]\s*(\d{1,2})\s*$/.exec(s || '');
  if (!m) return null; var t = +m[1], b = +m[2];
  return D.types[t] && D.ans[t] && D.ans[t].rows[t + '.' + b] ? { t: t, b: b } : null;
}

function render(app) {
  var h = '<div class="o150"><h1>150 bài ôn tập</h1><p class="mut">15 dạng × 10 bài. Đọc kỹ lưu ý chung trước, sau đó nhập số dạng và số bài để xem hướng dẫn giải của dạng và đáp án của bài.</p>';
  h += '<div class="card"><h2>Lưu ý chung khi làm bài</h2>' + D.notes + '</div>';
  h += '<div class="card"><h2>Tra cứu đáp án</h2><div class="o150-search">' +
    '<div><label>Mã bài (dạng.bài)</label><input id="o_q" placeholder="Ví dụ: 12.3" inputmode="decimal" autocomplete="off"></div>' +
    '<div><label>hoặc chọn Dạng</label><select id="o_t"><option value="">-- Dạng --</option>' + Object.keys(D.types).map(function (k) { return '<option value="' + k + '">Dạng ' + k + ' – ' + esc(D.types[k].title) + '</option>'; }).join('') + '</select></div>' +
    '<div><label>Bài số</label><select id="o_b"><option value="">-- Bài --</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return '<option>' + i + '</option>'; }).join('') + '</select></div>' +
    '<button class="btn" id="o_go">Xem đáp án</button></div><p class="mut" id="o_err"></p>' +
    '<div class="o150-chips">' + Object.keys(D.types).map(function (k) { return '<button data-t="' + k + '">Dạng ' + k + '</button>'; }).join('') + '</div></div>';
  h += '<div id="o_res"></div></div>';
  app.innerHTML = h;
  var q = app.querySelector('#o_q'), st = app.querySelector('#o_t'), sb = app.querySelector('#o_b'), err = app.querySelector('#o_err');
  function go() {
    var p = q.value.trim() ? parse(q.value) : (st.value && sb.value ? { t: +st.value, b: +sb.value } : null);
    if (!p) { err.textContent = 'Không tìm thấy bài. Nhập theo dạng "số dạng.số bài", ví dụ 5.7 (dạng 1–15, bài 1–10).'; return; }
    err.textContent = ''; show(app, p.t, p.b);
  }
  app.querySelector('#o_go').onclick = go;
  q.onkeydown = function (e) { if (e.key === 'Enter') go(); };
  st.onchange = sb.onchange = function () { q.value = ''; if (st.value && sb.value) go(); };
  app.querySelectorAll('.o150-chips button').forEach(function (b) { b.onclick = function () { q.value = ''; st.value = b.getAttribute('data-t'); sb.value = sb.value || '1'; go(); }; });
  if (sel.t) show(app, sel.t, sel.b, true);
}

function show(app, t, b, noScroll) {
  sel = { t: t, b: b };
  var T = D.types[t], A = D.ans[t], key = t + '.' + b, row = A.rows[key], head = A.head.slice(1);
  app.querySelector('#o_t').value = t; app.querySelector('#o_b').value = b;
  app.querySelectorAll('.o150-chips button').forEach(function (x) { x.classList.toggle('on', +x.getAttribute('data-t') === t); });
  var h = '<div class="card"><h2>Đáp án Bài ' + key + '</h2>' + A.pre +
    '<table class="o150-ans">' + head.map(function (c, i) { return '<tr><th>' + c + '</th><td>' + (row[i] || '') + '</td></tr>'; }).join('') + '</table>' + A.post +
    '<div class="o150-nav"><button class="btn sec" id="o_prev"' + (t === 1 && b === 1 ? ' disabled' : '') + '>← Bài trước</button><button class="btn sec" id="o_next"' + (t === 15 && b === 10 ? ' disabled' : '') + '>Bài sau →</button></div></div>';
  h += '<div class="card"><h2>Hướng dẫn giải chung – Dạng ' + t + ': ' + esc(T.title) + '</h2>' + T.html + '</div>';
  var res = app.querySelector('#o_res'); res.innerHTML = h;
  res.querySelector('#o_prev').onclick = function () { var nt = t, nb = b - 1; if (nb < 1) { nt--; nb = 10; } show(app, nt, nb); };
  res.querySelector('#o_next').onclick = function () { var nt = t, nb = b + 1; if (nb > 10) { nt++; nb = 1; } show(app, nt, nb); };
  if (!noScroll) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

window.ON150UI = { render: render };
})();
