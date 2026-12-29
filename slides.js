/* Tab "Slide bài giảng" – trình chiếu HTML, nền động + hiệu ứng Liquid Glass (v26.07).
   Nội dung slide nằm trong thư mục slides/ (W1.json … W14.json + slides/img/). Không có transcript, không có nút tải. */
(function () {
'use strict';
var DECKS = [
  { w: 1, c: 1, t: 'Tổng quan về QTTC trong DNTM' },
  { w: 2, c: 2, t: 'Giá trị thời gian của tiền tệ' },
  { w: 3, c: 3, t: 'Phân tích tình hình tài chính DN' },
  { w: 4, c: 3, t: 'Phân tích đòn bẩy' },
  { w: 5, t: 'Thảo luận và đánh giá lần 1', none: 1 },
  { w: 6, c: 4, t: 'Quản trị tiền mặt và khoản phải thu' },
  { w: 7, c: 4, t: 'Quản trị tồn kho' },
  { w: 8, c: 5, t: 'Chi phí sử dụng vốn của DN' },
  { w: 9, c: 5, t: 'Chi phí sử dụng vốn bình quân (WACC)' },
  { w: 10, c: 5, t: 'Chi phí sử dụng vốn cận biên (MCC)' },
  { w: 11, t: 'Thảo luận và đánh giá lần 2', none: 1 },
  { w: 12, c: 6, t: 'Hoạch định tài chính trong DN' },
  { w: 13, c: 6, t: 'Lập dự toán BCTC theo phương pháp diễn giải' },
  { w: 14, c: 6, t: 'Lập kế hoạch tài chính theo phương pháp quy nạp' }
];
var BASE = 'slides/', cache = {}, real = DECKS.filter(function (d) { return !d.none; });
var st = { w: 1, i: 0, data: null, app: null };
try { var sv = JSON.parse(localStorage.getItem('qttc_slide') || '{}'); if (sv.w) { st.w = sv.w; st.i = sv.i || 0; } } catch (e) { }
function save() { try { localStorage.setItem('qttc_slide', JSON.stringify({ w: st.w, i: st.i })); } catch (e) { } }

var css = document.createElement('style');
css.textContent =
  '.sl-weeks{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:thin}' +
  '.sl-weeks button{flex:none;border:1px solid var(--glass-b,rgba(0,0,0,.12));background:var(--field,rgba(255,255,255,.5));border-radius:12px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;color:inherit}' +
  '.sl-weeks button.on{background:var(--pri,#2563eb);color:#fff;border-color:transparent}.sl-weeks button.off{opacity:.45;cursor:default}' +
  '.sl-wrap{position:relative;user-select:none;-webkit-user-select:none}' +
  '.sl-stage{position:relative;width:100%;aspect-ratio:16/9;container-type:inline-size;overflow:hidden;border-radius:18px;background:#eef3fb;box-shadow:0 18px 50px rgba(13,15,104,.22),0 0 0 1px rgba(255,255,255,.6) inset;touch-action:pan-y}' +
  '.sl-wrap:fullscreen{display:flex;align-items:center;justify-content:center;background:#0b1030}.sl-wrap:fullscreen .sl-stage{width:min(100vw,177.78vh);border-radius:0}' +
  /* nền động */
  '.sl-bg{position:absolute;inset:-20%;filter:blur(6cqw);opacity:.95}' +
  '.sl-bg i{position:absolute;border-radius:50%;mix-blend-mode:multiply;animation:slf 22s ease-in-out infinite alternate}' +
  '.sl-bg i:nth-child(1){width:55%;height:70%;left:-5%;top:-10%;background:#9fb7ff;animation-duration:24s}' +
  '.sl-bg i:nth-child(2){width:45%;height:60%;right:-5%;top:5%;background:#ffd2a3;animation-duration:19s;animation-delay:-6s}' +
  '.sl-bg i:nth-child(3){width:50%;height:55%;left:25%;bottom:-15%;background:#b8f0ff;animation-duration:27s;animation-delay:-12s}' +
  '.sl-bg i:nth-child(4){width:30%;height:40%;left:55%;top:40%;background:#d9c6ff;animation-duration:21s;animation-delay:-3s}' +
  '@keyframes slf{0%{transform:translate(0,0) scale(1)}50%{transform:translate(8%,6%) scale(1.15)}100%{transform:translate(-6%,10%) scale(.92)}}' +
  '.sl-grain{position:absolute;inset:0;background:radial-gradient(circle at 20% 10%,rgba(255,255,255,.55),transparent 40%),linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 30%)}' +
  /* slide */
  '.sl-page{position:absolute;inset:0;font-family:Arial,"Helvetica Neue",system-ui,sans-serif;color:#1F2937;font-size:1.875cqw;line-height:1.2}' +
  '.sl-page.in{animation:slin .55s cubic-bezier(.2,.8,.2,1) both}.sl-page.out{animation:slout .35s ease both}' +
  '.sl-page.in.back{animation-name:slinb}' +
  '@keyframes slin{from{opacity:0;transform:translateX(4%) scale(.97);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}' +
  '@keyframes slinb{from{opacity:0;transform:translateX(-4%) scale(.97);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}' +
  '@keyframes slout{to{opacity:0;transform:scale(.985);filter:blur(4px)}}' +
  '.sl-el{position:absolute;box-sizing:border-box;animation:slel .6s cubic-bezier(.2,.8,.2,1) both}' +
  '@keyframes slel{from{opacity:0;transform:translateY(1.2cqw)}to{opacity:1;transform:none}}' +
  '.sl-el.glass{backdrop-filter:blur(1.4cqw) saturate(1.7);-webkit-backdrop-filter:blur(1.4cqw) saturate(1.7);border:1px solid rgba(255,255,255,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -1px 0 rgba(255,255,255,.25),0 .5cqw 1.6cqw rgba(13,15,104,.10)}' +
  '.sl-el.glass.dark{border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 .6cqw 1.8cqw rgba(13,15,104,.25)}' +
  '.sl-el.glass:before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,0) 45%);pointer-events:none}' +
  '.sl-el.glass.dark:before{background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,0) 50%)}' +
  '.sl-tx{position:absolute;inset:0;display:flex;flex-direction:column;overflow:visible}.sl-tx.v-mid{justify-content:center}.sl-tx.v-bot{justify-content:flex-end}' +
  '.sl-tx p{margin:0;overflow-wrap:break-word;width:100%;flex:none;box-sizing:border-box}.sl-tx .bu{display:inline-block;width:1.1em;margin-left:-1.1em;text-indent:0}' +
  '.sl-tx p[style*="padding-left"]{text-indent:0}' +
  '.sl-page math{font-size:1em;font-family:"Cambria Math","STIX Two Math","Latin Modern Math",Cambria,serif}' +
  '.sl-page sub,.sl-page sup{font-size:.7em}' +
  '.sl-tbl{border-collapse:separate;border-spacing:0;width:100%;height:100%;table-layout:fixed;border-radius:1cqw;overflow:hidden;backdrop-filter:blur(1.2cqw) saturate(1.6);-webkit-backdrop-filter:blur(1.2cqw) saturate(1.6);background:rgba(255,255,255,.35);border:1px solid rgba(255,255,255,.7);box-shadow:0 .5cqw 1.6cqw rgba(13,15,104,.1)}' +
  '.sl-tbl td{border-bottom:1px solid rgba(13,15,104,.1);border-right:1px solid rgba(13,15,104,.06);vertical-align:top;overflow:hidden}.sl-tbl td.v-mid{vertical-align:middle}.sl-tbl td.v-bot{vertical-align:bottom}' +
  '.sl-tbl td p{margin:0}' +
  '.sl-chrome{position:absolute;left:2%;right:2%;bottom:1.6%;display:flex;justify-content:space-between;align-items:center;font:600 1.05cqw/1 Arial,sans-serif;color:#0D0F68;opacity:.75;pointer-events:none}' +
  '.sl-chrome b{padding:.45cqw 1cqw;border-radius:99px;background:rgba(255,255,255,.45);backdrop-filter:blur(1cqw);border:1px solid rgba(255,255,255,.7)}' +
  '.sl-uni{position:absolute;left:0;right:0;top:0;height:17.8%;display:flex;flex-direction:column;justify-content:flex-start;padding-top:1.1cqw;box-sizing:border-box;align-items:center;font:700 2.1cqw/1.35 Arial,sans-serif;color:#fff;background:linear-gradient(90deg,rgba(13,15,104,.86),rgba(31,95,168,.78));backdrop-filter:blur(1.4cqw);border-bottom:1px solid rgba(255,255,255,.4)}.sl-uni small{font-size:1.6cqw;font-weight:600;opacity:.9}' +
  '.sl-tap{position:absolute;top:0;bottom:0;width:22%;cursor:pointer;z-index:5}.sl-tap.l{left:0}.sl-tap.r{right:0}' +
  '.sl-ctl{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;flex-wrap:wrap}' +
  '.sl-ctl .sl-mid{display:flex;align-items:center;gap:10px;flex:1;justify-content:center;min-width:200px}' +
  '.sl-prog{flex:1;max-width:360px;height:6px;border-radius:99px;background:rgba(13,15,104,.12);overflow:hidden}.sl-prog i{display:block;height:100%;background:linear-gradient(90deg,#0D0F68,#F28C28);border-radius:99px;transition:width .35s}' +
  '.sl-num{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}' +
  '.sl-wrap:fullscreen .sl-fs{position:absolute;right:14px;bottom:14px;z-index:9}' +
  '.sl-fs{border:0;border-radius:10px;padding:6px 10px;cursor:pointer;background:rgba(255,255,255,.6);backdrop-filter:blur(8px);font:inherit;font-size:13px}' +
  '.sl-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}' +
  '.sl-wnav{display:flex;justify-content:space-between;gap:10px;margin-top:10px;flex-wrap:wrap}';
document.head.appendChild(css);

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function rgba(f, a) { var h = f[0]; return 'rgba(' + parseInt(h.substr(0, 2), 16) + ',' + parseInt(h.substr(2, 2), 16) + ',' + parseInt(h.substr(4, 2), 16) + ',' + a + ')'; }
function lum(h) { var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }
var PT = 1 / 9.6; // 1pt = (1/9.6) cqw khi slide rộng 960pt

function boxStyle(b) { return 'left:' + b[0] + '%;top:' + b[1] + '%;width:' + b[2] + '%;height:' + b[3] + '%;'; }
function txHtml(tx) {
  var ins = tx.ins || [7.2, 3.6, 7.2, 3.6];
  return '<div class="sl-tx v-' + (tx.v || 'top') + '" style="padding:' + (ins[1] * PT) + 'cqw ' + (ins[2] * PT) + 'cqw ' + (ins[3] * PT) + 'cqw ' + (ins[0] * PT) + 'cqw' + (tx.nowrap ? ';white-space:nowrap' : '') + (tx.vert ? ';writing-mode:vertical-rl' + (tx.vert === 'vert270' ? ';transform:rotate(180deg)' : '') : '') + '">' + tx.html + '</div>';
}
function el(e, k) {
  var s = boxStyle(e.b) + 'animation-delay:' + Math.min(k * 28, 700) + 'ms;';
  if (e.rot) s += 'transform:rotate(' + e.rot + 'deg);';
  if (e.t === 'img') {
    return '<div class="sl-el" style="' + s + (e.g === 'ellipse' ? 'border-radius:50%;' : 'border-radius:.8cqw;') + 'overflow:hidden;box-shadow:0 .6cqw 1.8cqw rgba(13,15,104,.18)"><img alt="" draggable="false" src="' + BASE + 'img/' + e.src + '" style="width:100%;height:100%;object-fit:' + (e.crop ? 'cover' : 'fill') + ';display:block;pointer-events:none"></div>';
  }
  if (e.t === 'line') return '';
  if (e.t === 'tbl') return '<div class="sl-el" style="' + s + '">' + table(e) + '</div>';
  if (e.t === 'chart') return '<div class="sl-el" style="' + s + 'border-radius:1cqw;background:rgba(255,255,255,.4);backdrop-filter:blur(1.2cqw);border:1px solid rgba(255,255,255,.7)">' + chart(e.chart, e.b) + '</div>';
  // hình khối
  var cls = 'sl-el', inner = '';
  if (e.f) {
    var dark = lum(e.f[0]) < .8; cls += ' glass' + (dark ? ' dark' : '');
    s += 'background:' + rgba(e.f, (dark ? .8 : .42) * (e.f[1] == null ? 1 : e.f[1])) + ';';
  }
  if (e.ln && !e.f) s += 'border:' + Math.max(1, e.ln.w * .75) + 'px solid #' + e.ln.c + ';';
  else if (e.ln && e.f) s += 'border-color:' + rgba([e.ln.c], .55) + ';';
  var W = e.b[2], H = e.b[3] * 9 / 16; // theo đơn vị cqw
  if (e.g === 'roundRect') s += 'border-radius:' + (Math.min(W, H) * (e.rr == null ? .1667 : e.rr)) + 'cqw;';
  else if (e.g === 'ellipse') s += 'border-radius:50%;';
  else if (e.g === 'rightArrow') { s += 'clip-path:polygon(0 25%,62% 25%,62% 0,100% 50%,62% 100%,62% 75%,0 75%);border:0;backdrop-filter:none;'; }
  else if (e.g === 'leftRightArrow') { s += 'clip-path:polygon(0 50%,22% 0,22% 25%,78% 25%,78% 0,100% 50%,78% 100%,78% 75%,22% 75%,22% 100%);border:0;'; }
  else if (e.f) s += 'border-radius:.35cqw;';
  if (e.tx) inner = txHtml(e.tx);
  return '<div class="' + cls + '" style="' + s + '">' + inner + '</div>';
}
function table(e) {
  var h = '<table class="sl-tbl"><colgroup>' + e.cols.map(function (c) { return '<col style="width:' + c + '%">'; }).join('') + '</colgroup>';
  var tot = e.rows.reduce(function (a, r) { return a + r.h; }, 0);
  e.rows.forEach(function (r) {
    h += '<tr style="height:' + (r.h / tot * 100) + '%">';
    r.c.forEach(function (c) {
      if (!c) return;
      var ins = c.ins || [7.2, 3.6, 7.2, 3.6], s = 'padding:' + (ins[1] * PT) + 'cqw ' + (ins[2] * PT) + 'cqw ' + (ins[3] * PT) + 'cqw ' + (ins[0] * PT) + 'cqw;';
      if (c.f) { var dark = lum(c.f[0]) < .8; s += 'background:' + rgba(c.f, dark ? .85 : .45) + ';'; }
      h += '<td class="' + (c.v ? 'v-' + c.v : '') + '"' + (c.cs ? ' colspan="' + c.cs + '"' : '') + (c.rs ? ' rowspan="' + c.rs + '"' : '') + ' style="' + s + '">' + c.html + '</td>';
    });
    h += '</tr>';
  });
  return h + '</table>';
}
function fmt(v) { return typeof v === 'number' ? v.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : esc(v == null ? '' : v); }
var PAL = ['#0D0F68', '#F28C28', '#1F5FA8', '#2E7D4F', '#B83227', '#6B7280'];
function chart(c, b) {
  var VW = 1000, VH = 1000 * (b[3] * 9 / 16) / b[2], L = 90, R = 30, T = c.title ? 70 : 30, B = 80, pw = VW - L - R, ph = VH - T - B;
  var s = c.series || [], scatter = c.type === 'scatterChart', bar = c.type === 'barChart';
  var ys = [], xs = []; s.forEach(function (x) { x.y.forEach(function (v) { if (typeof v === 'number') ys.push(v); }); if (scatter) x.x.forEach(function (v) { if (typeof v === 'number') xs.push(v); }); });
  var yax = (c.axes || []).filter(function (a) { return a.pos === 'l'; })[0] || {}, xax = (c.axes || []).filter(function (a) { return a.pos === 'b'; })[0] || {};
  var y0 = yax.min != null ? yax.min : Math.min(0, Math.min.apply(null, ys)), y1 = yax.max != null ? yax.max : Math.max.apply(null, ys) * 1.1;
  if (!(y1 > y0)) y1 = y0 + 1;
  var cats = scatter ? null : (s[0] ? s[0].x : []);
  var x0 = scatter ? (xax.min != null ? xax.min : Math.min.apply(null, xs)) : 0, x1 = scatter ? (xax.max != null ? xax.max : Math.max.apply(null, xs)) : cats.length;
  if (!(x1 > x0)) x1 = x0 + 1;
  var X = function (v) { return L + (v - x0) / (x1 - x0) * pw; }, Y = function (v) { return T + ph - (v - y0) / (y1 - y0) * ph; };
  var o = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" style="width:100%;height:100%;display:block;font-family:Arial,sans-serif">';
  if (c.title) o += '<text x="' + VW / 2 + '" y="44" text-anchor="middle" font-size="24" font-weight="700" fill="#0D0F68">' + esc(c.title) + '</text>';
  for (var g = 0; g <= 5; g++) { var v = y0 + (y1 - y0) * g / 5, yy = Y(v); o += '<line x1="' + L + '" x2="' + (VW - R) + '" y1="' + yy + '" y2="' + yy + '" stroke="rgba(13,15,104,.12)"/><text x="' + (L - 10) + '" y="' + (yy + 8) + '" text-anchor="end" font-size="17" fill="#374151">' + fmt(Math.round(v * 100) / 100) + '</text>'; }
  o += '<line x1="' + L + '" x2="' + (VW - R) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '" stroke="#0D0F68" stroke-width="2"/><line x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + (T + ph) + '" stroke="#0D0F68" stroke-width="2"/>';
  if (scatter) { for (var k = 0; k <= 5; k++) { var xv = x0 + (x1 - x0) * k / 5; o += '<text x="' + X(xv) + '" y="' + (T + ph + 32) + '" text-anchor="middle" font-size="17" fill="#374151">' + fmt(Math.round(xv)) + '</text>'; } }
  else cats.forEach(function (ct, i) { o += '<text x="' + (L + (i + .5) * pw / cats.length) + '" y="' + (T + ph + 32) + '" text-anchor="middle" font-size="17" fill="#374151">' + fmt(ct) + '</text>'; });
  s.forEach(function (sr, si) {
    var col = sr.c ? '#' + sr.c : PAL[si % PAL.length];
    if (bar) {
      var n = s.length, bw = pw / cats.length * .7 / n;
      sr.y.forEach(function (v, i) { if (typeof v !== 'number') return; var x = L + i * pw / cats.length + pw / cats.length * .15 + si * bw; o += '<rect x="' + x + '" y="' + Y(Math.max(v, 0)) + '" width="' + bw + '" height="' + Math.abs(Y(v) - Y(0)) + '" rx="6" fill="' + col + '" opacity=".85"/>'; });
    } else {
      var pts = sr.y.map(function (v, i) { if (typeof v !== 'number') return null; var x = scatter ? sr.x[i] : i + .5; return typeof x === 'number' ? (scatter ? X(x) : L + x * pw / cats.length) + ',' + Y(v) : null; }).filter(Boolean);
      o += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + col + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
      if (c.type === 'lineChart') pts.forEach(function (p) { var q = p.split(','); o += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" fill="' + col + '"/>'; });
    }
  });
  var lx = L + 10; s.forEach(function (sr, si) { if (!sr.name) return; var col = sr.c ? '#' + sr.c : PAL[si % PAL.length]; o += '<rect x="' + lx + '" y="' + (VH - 34) + '" width="22" height="10" rx="4" fill="' + col + '"/><text x="' + (lx + 30) + '" y="' + (VH - 24) + '" font-size="17" fill="#1F2937">' + esc(sr.name) + '</text>'; lx += 40 + sr.name.length * 12; });
  if (xax.title) o += '<text x="' + (VW - R) + '" y="' + (VH - 8) + '" text-anchor="end" font-size="17" fill="#6B7280">' + esc(xax.title) + '</text>';
  if (yax.title) o += '<text x="' + (L + 6) + '" y="' + (T - 8) + '" font-size="17" fill="#6B7280">' + esc(yax.title) + '</text>';
  return o + '</svg>';
}
function deckOf(w) { return DECKS.filter(function (d) { return d.w === w; })[0]; }

function slideHtml(sl, n, N, d, dir) {
  var h = '<div class="sl-page in' + (dir < 0 ? ' back' : '') + '">';
  if (/title slide/i.test(sl.layout || '')) h += '<div class="sl-uni">TRƯỜNG ĐẠI HỌC KINH TẾ – KỸ THUẬT CÔNG NGHIỆP</div>';
  sl.els.forEach(function (e, k) { h += el(e, k); });
  var ls = sl.els.filter(function (e) { return e.t === 'line'; });
  if (ls.length) {
    h += '<svg class="sl-el" style="left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;animation-delay:200ms" viewBox="0 0 1600 900"><defs>';
    var seen = {}; ls.forEach(function (e) { if (!seen[e.ln.c]) { seen[e.ln.c] = 1; h += '<marker id="slar' + e.ln.c + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#' + e.ln.c + '"/></marker>'; } });
    h += '</defs>';
    ls.forEach(function (e) {
      var x = e.b[0] * 16, y = e.b[1] * 9, w = e.b[2] * 16, hh = e.b[3] * 9;
      var x1 = e.fh ? x + w : x, x2 = e.fh ? x : x + w, y1 = e.fv ? y + hh : y, y2 = e.fv ? y : y + hh;
      var d = e.g === 'bent' ? 'M' + x1 + ' ' + y1 + 'H' + ((x1 + x2) / 2) + 'V' + y2 + 'H' + x2 : 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2;
      var c = '#' + e.ln.c, tr = e.rot ? ' transform="rotate(' + e.rot + ' ' + (x + w / 2) + ' ' + (y + hh / 2) + ')"' : '';
      h += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(1.2, e.ln.w * 1.6) + '"' + (e.ln.d ? ' stroke-dasharray="6 5"' : '') + (e.ln.te ? ' marker-end="url(#slar' + e.ln.c + ')"' : '') + (e.ln.he ? ' marker-start="url(#slar' + e.ln.c + ')"' : '') + tr + '/>';
    });
    h += '</svg>';
  }
  h += '<div class="sl-chrome"><b>Học phần: QTTC trong DNTM · Tuần ' + d.w + '</b><b>' + n + ' / ' + N + '</b></div></div>';
  return h;
}
function draw(dir) {
  var d = deckOf(st.w), data = st.data, N = data.slides.length; st.i = Math.max(0, Math.min(N - 1, st.i)); save();
  var stage = st.app.querySelector('.sl-stage'); if (!stage) return;
  // xoá mọi slide cũ (kể cả khi bấm chuyển nhanh liên tục) – chỉ giữ 1 slide đang hiện
  stage.querySelectorAll('.sl-page').forEach(function (old) {
    if (old.classList.contains('out')) { old.remove(); return; }
    old.classList.remove('in'); old.classList.add('out'); old.style.pointerEvents = 'none';
    setTimeout(function () { if (old.parentNode) old.remove(); }, 340);
  });
  stage.insertAdjacentHTML('beforeend', slideHtml(data.slides[st.i], st.i + 1, N, d, dir));
  st.app.querySelector('.sl-num').textContent = 'Slide ' + (st.i + 1) + ' / ' + N;
  st.app.querySelector('.sl-prog i').style.width = ((st.i + 1) / N * 100) + '%';
  st.app.querySelector('#sl_p').disabled = st.i === 0 && !prevDeck();
  st.app.querySelector('#sl_n').disabled = st.i === N - 1 && !nextDeck();
  st.app.querySelector('#sl_p').textContent = st.i === 0 && prevDeck() ? '← Tuần ' + prevDeck().w : '← Slide trước';
  st.app.querySelector('#sl_n').textContent = st.i === N - 1 && nextDeck() ? 'Sang tuần ' + nextDeck().w + ' →' : 'Slide sau →';
}
function prevDeck() { var i = real.indexOf(deckOf(st.w)); return real[i - 1]; }
function nextDeck() { var i = real.indexOf(deckOf(st.w)); return real[i + 1]; }
function go(delta) {
  var N = st.data.slides.length;
  if (st.i + delta < 0) { var p = prevDeck(); if (p) open(p.w, -1); return; }
  if (st.i + delta >= N) { var n = nextDeck(); if (n) open(n.w, 0); return; }
  st.i += delta; draw(delta);
}
function load(w) {
  if (cache[w]) return Promise.resolve(cache[w]);
  return fetch(BASE + 'W' + w + '.json').then(function (r) { if (!r.ok) throw new Error('Không tải được slide tuần ' + w); return r.json(); }).then(function (j) { cache[w] = j; return j; });
}
function open(w, at) { st.w = w; st.i = at == null ? 0 : at; render(st.app); }

function render(app) {
  st.app = app; var d = deckOf(st.w); if (!d || d.none) { st.w = 1; d = deckOf(1); }
  var i = real.indexOf(d), pv = real[i - 1], nx = real[i + 1];
  app.innerHTML = '<h1>Slide bài giảng</h1><div class="card"><div class="sl-weeks">' + DECKS.map(function (x) {
    return '<button class="' + (x.w === st.w ? 'on' : '') + (x.none ? ' off' : '') + '" ' + (x.none ? 'title="Tuần thảo luận – không có slide"' : 'data-w="' + x.w + '"') + '>Tuần ' + x.w + '</button>';
  }).join('') + '</div><div class="sl-head"><h2 style="margin:.2em 0">Tuần ' + d.w + ' · Chương ' + d.c + ' – ' + esc(d.t) + '</h2><button class="sl-fs" id="sl_fs" title="Trình chiếu toàn màn hình">⛶ Toàn màn hình</button></div>' +
    '<div class="sl-wrap"><div class="sl-stage"><div class="sl-bg"><i></i><i></i><i></i><i></i></div><div class="sl-grain"></div><div class="sl-tap l"></div><div class="sl-tap r"></div><div class="sl-page in"><div class="sl-tx v-mid" style="text-align:center;color:#6B7280">Đang tải slide…</div></div></div></div>' +
    '<div class="sl-ctl"><button class="btn sec" id="sl_p">← Slide trước</button><div class="sl-mid"><span class="sl-num">…</span><div class="sl-prog"><i style="width:0"></i></div></div><button class="btn" id="sl_n">Slide sau →</button></div>' +
    '<div class="sl-wnav"><button class="btn sec" data-w="' + (pv ? pv.w : '') + '"' + (pv ? '' : ' disabled') + '>⟵ ' + (pv ? 'Tuần ' + pv.w + ': ' + esc(pv.t) : 'Tuần trước') + '</button><button class="btn sec" data-w="' + (nx ? nx.w : '') + '"' + (nx ? '' : ' disabled') + '>' + (nx ? 'Tuần ' + nx.w + ': ' + esc(nx.t) : 'Tuần sau') + ' ⟶</button></div>' +
    '<p class="mut">Dùng phím ← → (hoặc vuốt trên điện thoại, chạm hai bên slide) để chuyển slide. Tuần 5 và 11 là tuần thảo luận.</p></div>';
  app.querySelectorAll('[data-w]').forEach(function (b) { b.onclick = function () { var w = +b.getAttribute('data-w'); if (w) { open(w, 0); window.scrollTo(0, 0); } }; });
  app.querySelector('#sl_p').onclick = function () { go(-1); };
  app.querySelector('#sl_n').onclick = function () { go(1); };
  app.querySelector('.sl-tap.l').onclick = function () { go(-1); };
  app.querySelector('.sl-tap.r').onclick = function () { go(1); };
  var wrap = app.querySelector('.sl-wrap');
  app.querySelector('#sl_fs').onclick = function () { try { (wrap.requestFullscreen || wrap.webkitRequestFullscreen).call(wrap); } catch (e) { } };
  wrap.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var sx = null; wrap.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); sx = null; });
  var on = app.querySelector('.sl-weeks .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  var w = st.w;
  load(w).then(function (j) {
    if (st.w !== w || st.app !== app) return; st.data = j;
    if (st.i < 0) st.i = j.slides.length - 1;
    var pg = app.querySelector('.sl-stage .sl-page'); if (pg) pg.remove();
    draw(1);
  }).catch(function (e) { var pg = app.querySelector('.sl-stage .sl-page'); if (pg) pg.innerHTML = '<div class="sl-tx v-mid" style="text-align:center">' + esc(e.message) + '</div>'; });
}
document.addEventListener('keydown', function (e) {
  if (!st.app || !st.data || !document.body.contains(st.app.querySelector('.sl-stage') || document.createElement('i'))) return;
  if (/INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || '')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
});
window.SLIDES = { render: render, decks: DECKS };
})();
