/* extras.js – v26.07: lịch sử phiên bản (pop-up) */
(function () {
  'use strict';
  var CUR = { v: 'v26.07', d: '29/12/2026' };
  var HIST = [
    { v: 'v26.07', d: '29/12/2026', items: ['Bổ sung tính năng ôn tập.', 'Cập nhật giao diện website.'] },
    { v: 'v26.06', d: '02/12/2026', items: ['Cập nhật giao diện hệ thống.'] },
    { v: 'v26.05', d: '26/11/2026', items: ['Cập nhật nội dung bài tập mới: vẽ đồ thị chi phí sử dụng vốn cận biên (MCC).'] },
    { v: 'v26.04', d: '24/11/2026', items: ['Cập nhật giao diện website.', 'Cập nhật cơ chế ôn tập và làm bài mới.', 'Chỉnh sửa cơ chế trên hệ thống.'] },
    { v: 'v26.03', d: '16/11/2026', items: ['Cập nhật giao diện website.', 'Cập nhật cơ chế ôn tập và làm bài mới.', 'Chỉnh sửa lỗi hệ thống trên máy chủ.'] },
    { v: 'v26.02', d: '06/11/2026', items: ['Chỉnh sửa và cập nhật nội dung các câu hỏi học tập.', 'Chỉnh sửa lỗi hệ thống trên máy chủ.'] },
    { v: 'v26.01', d: '28/10/2026', items: ['Tích hợp hệ thống câu hỏi các tuần.', 'Tích hợp đăng nhập làm bài.'] }
  ];
  var css = '' +
    '.verlink{background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--pri,#2a4fd6);text-decoration:underline;cursor:pointer}' +
    '.vmodal{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,15,30,.35);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    '.vbox{width:min(560px,100%);max-height:85vh;overflow:auto;border-radius:22px;padding:20px 22px;background:var(--card,rgba(255,255,255,.75));-webkit-backdrop-filter:saturate(180%) blur(24px);backdrop-filter:saturate(180%) blur(24px);border:1px solid var(--glass-b,rgba(255,255,255,.8));box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 24px 60px rgba(20,30,80,.3);color:var(--ink,#152033);-webkit-user-select:text;user-select:text}' +
    '@media(prefers-color-scheme:dark){.vbox{background:rgba(24,32,56,.88)}}' +
    '.vbox h2{margin:0 0 12px;font-size:20px}.vbox .vx{float:right;border:0;background:var(--acc,rgba(72,110,255,.1));color:var(--ink,#152033);border-radius:99px;width:34px;height:34px;font-size:18px;cursor:pointer}' +
    '.vitem{padding:12px 0;border-top:1px solid var(--line,rgba(30,50,110,.12))}.vitem:first-of-type{border-top:0}' +
    '.vitem h3{margin:0 0 4px;font-size:15.5px}.vitem h3 span{font-weight:500;color:var(--mut,#56627a);font-size:14px}.vitem ul{margin:4px 0 0;padding-left:20px}.vitem li{margin:3px 0;font-size:14.5px}' +
    '.vtag{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;font-size:11.5px;font-weight:700;background:rgba(40,180,110,.16);color:#177245;vertical-align:2px}' +
    /* đầu trang: tên ứng dụng (trái) – tên sinh viên + nút Đăng xuất (phải) trên cùng một dòng; thanh menu dòng dưới */
    '.top:not(.hidden){display:grid!important;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"brand who" "nav nav";align-items:center;row-gap:10px}' +
    '.top .brand{grid-area:brand}.top nav#nav{grid-area:nav;justify-self:start}' +
    '.top .who{grid-area:who;display:flex;align-items:center;gap:10px;justify-self:end;font-size:13.5px;min-width:0}' +
    '.top #whoami{display:inline-flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;border-radius:99px;background:var(--field,rgba(255,255,255,.66));border:1px solid var(--glass-b,rgba(255,255,255,.75));color:var(--ink,#152033);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46vw}' +
    '.top #whoami::before{content:"";flex:none;width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,var(--pri,#2a4fd6),#7b5cf6) center/14px no-repeat;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%272.2%27 stroke-linecap=%27round%27%3E%3Ccircle cx=%2712%27 cy=%278%27 r=%274%27/%3E%3Cpath d=%27M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6%27/%3E%3C/svg%3E"),linear-gradient(135deg,#2a4fd6,#7b5cf6)}' +
    '.top #logout{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:99px;text-decoration:none!important;font-weight:600;font-size:13.5px;line-height:1;color:#b42318;background:rgba(255,255,255,.7);border:1px solid rgba(180,35,24,.25);box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 4px 12px rgba(40,60,130,.08);cursor:pointer;transition:background .2s,transform .15s}' +
    '.top #logout::before{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    '.top #logout:hover{background:#fff0ee;transform:translateY(-1px)}.top #logout:focus-visible{outline:3px solid rgba(90,124,255,.55);outline-offset:2px}' +
    '@media(prefers-color-scheme:dark){.top #logout{background:rgba(255,255,255,.08);color:#ff8a80;border-color:rgba(255,138,128,.35)}.top #logout:hover{background:rgba(255,138,128,.14)}}' +
    '@media(max-width:700px){.top{grid-template-columns:1fr;grid-template-areas:"brand" "who" "nav"}.top .who{justify-self:start;flex-wrap:wrap}.top #whoami{max-width:100%;white-space:normal;border-radius:16px}}' +
    /* thanh menu: mọi mục trên một dòng (cuộn ngang nếu màn hình hẹp) */
    'nav#nav{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;max-width:100%}nav#nav::-webkit-scrollbar{display:none}nav#nav button{white-space:nowrap;flex:none}' +
    'nav#nav .soon{display:inline-block;margin-left:4px;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:700;letter-spacing:.3px;background:rgba(240,180,40,.25);color:#8a5a00;vertical-align:1px}' +
    'nav#nav button.on .soon{background:rgba(255,255,255,.28);color:#fff}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function openHist() {
    var m = document.createElement('div'); m.className = 'vmodal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Lịch sử phiên bản');
    m.innerHTML = '<div class="vbox"><button class="vx" aria-label="Đóng">×</button><h2>Lịch sử phiên bản</h2>' + HIST.map(function (h, i) {
      return '<div class="vitem"><h3>Phiên bản ' + h.v + ' <span>(cập nhật ngày ' + h.d + ')</span>' + (i === 0 ? '<span class="vtag">Hiện tại</span>' : '') + '</h3><ul>' + h.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
    var close = function () { m.remove(); document.removeEventListener('keydown', onKey); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    m.addEventListener('click', function (e) { if (e.target === m || e.target.classList.contains('vx')) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(m); m.querySelector('.vx').focus();
  }
  function setVer() {
    document.querySelectorAll('.foot-ver').forEach(function (el) {
      el.innerHTML = 'Phiên bản: <button class="verlink" type="button" title="Xem lịch sử phiên bản">' + CUR.v + '</button> (cập nhật ngày ' + CUR.d + ').';
      el.querySelector('.verlink').addEventListener('click', openHist);
    });
  }
  function init() {
    setVer();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
