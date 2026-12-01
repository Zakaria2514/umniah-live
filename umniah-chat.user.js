// ==UserScript==
// @name         Umniah - Genesys Messenger demo (ML)
// @version      1.7
// @updateURL    https://zakaria2514.github.io/umniah-live/umniah-chat.user.js
// @downloadURL  https://zakaria2514.github.io/umniah-live/umniah-chat.user.js
// @description  Shows the Genesys Cloud Messenger (Layla, AVA) on umniah.com in this browser only, with a branded Layla launcher, and hides Umniah's current chat widget.
// @match        https://www.umniah.com/*
// @match        https://umniah.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function () {
  var AVATAR = 'https://api-cdn.mypurecloud.ie/uploads/v1/publicassets/images/eca30c9c-b4da-4a95-a231-5bd200e31079/0a7ec964-2893-45e5-b73d-86aaffd78f11.layla-avatar.png';
  var RED = '#D6083B', NAVY = '#202840';

  /* 1. Hide Umniah's existing Sprinklr chat (CSS + a watchdog for late iframes) */
  var css = 'iframe[src*="sprinklr" i],iframe[id*="spr" i],iframe[name*="spr" i],iframe[title*="sprinklr" i],' +
    '[id^="spr-"],[id*="sprinklr" i],[class*="sprinklr" i],[class^="spr-"],[class*=" spr-"]{display:none!important;visibility:hidden!important}' +
    /* open the Genesys window on the right, next to Layla's button */
    '.genesys-mxg-container-frame,.genesys-mxg-launcher-frame{left:auto!important;right:20px!important}' +
    '.genesys-mxg-launcher-frame{display:none!important}' +
    'html:not(.ist-mxg-open) .genesys-mxg-container-frame{visibility:hidden!important;pointer-events:none!important}';
  function addCss() {
    if (document.getElementById('ist-hide-spr')) return;
    var s = document.createElement('style'); s.id = 'ist-hide-spr'; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  addCss();
  new MutationObserver(addCss).observe(document.documentElement, { childList: true });
  setInterval(function () {
    var fr = document.querySelectorAll('iframe');
    for (var i = 0; i < fr.length; i++) {
      var f = fr[i], k = ((f.src || '') + ' ' + (f.id || '') + ' ' + (f.name || '') + ' ' + (f.title || '')).toLowerCase();
      if (k.indexOf('genesys') < 0 && (k.indexOf('sprinklr') >= 0 || /\bspr[-_]/.test(k))) {
        var el = f; for (var j = 0; j < 4 && el && el !== document.body; j++) { el.style.setProperty('display', 'none', 'important'); el = el.parentElement; }
      }
    }
  }, 800);

  /* 2. Genesys Messenger */
  function bootGenesys() {
    if (window._genesysJs) return;
    (function (g, e, n, es, ys) {
      g['_genesysJs'] = e;
      g[e] = g[e] || function () { (g[e].q = g[e].q || []).push(arguments); };
      g[e].t = 1 * new Date(); g[e].c = es;
      ys = document.createElement('script'); ys.async = 1; ys.src = n; ys.charset = 'utf-8';
      document.head.appendChild(ys);
    })(window, 'Genesys', 'https://apps.mypurecloud.ie/genesys-bootstrap/genesys.min.js',
       { environment: 'prod-euw1', deploymentId: '519fafd4-b72b-4725-8a0f-c9520c2a1ac1' });
  }

  /* 3. Branded Layla launcher + welcome card */
  function ui() {
    var host = document.createElement('div'); host.id = 'ist-layla';
    host.style.cssText = 'position:fixed;right:24px;bottom:24px;z-index:2147483000';
    document.body.appendChild(host);
    var r = host.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>' +
      '@import url("https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap");' +
      '*{box-sizing:border-box;font-family:Cairo,system-ui,sans-serif}' +
      '.btn{width:68px;height:68px;border-radius:50%;border:0;padding:0;cursor:pointer;position:relative;background:none;display:block;margin-left:auto}' +
      '.btn img{width:68px;height:68px;border-radius:50%;box-shadow:0 10px 30px rgba(214,8,59,.45);transition:transform .25s}' +
      '.btn:hover img{transform:scale(1.07)}' +
      '.ring{position:absolute;inset:-6px;border-radius:50%;border:3px solid ' + RED + ';animation:p 2.2s ease-out infinite}' +
      '@keyframes p{0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.35);opacity:0}}' +
      '.dot{position:absolute;right:2px;bottom:4px;width:16px;height:16px;border-radius:50%;background:#22c55e;border:3px solid #fff}' +
      '.card{width:340px;margin-bottom:14px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 24px 60px rgba(16,20,40,.28);' +
        'transform-origin:bottom right;animation:in .45s cubic-bezier(.2,.9,.3,1.2)}' +
      '@keyframes in{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:none}}' +
      '.hd{background:linear-gradient(135deg,' + NAVY + ' 0%,#2c3560 60%,' + RED + ' 140%);padding:18px 18px 16px;display:flex;gap:12px;align-items:center;color:#fff;position:relative}' +
      '.hd img{width:54px;height:54px;border-radius:50%;border:2px solid rgba(255,255,255,.7)}' +
      '.hd b{display:block;font-size:17px}.hd small{opacity:.85;font-size:12.5px;display:flex;align-items:center;gap:6px}' +
      '.hd small i{width:8px;height:8px;border-radius:50%;background:#4ade80;display:inline-block}' +
      '.x{position:absolute;top:10px;right:12px;background:rgba(255,255,255,.15);border:0;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:15px}' +
      '.bd{padding:16px 18px 18px}' +
      '.msg{background:#F4F5F9;border-radius:4px 16px 16px 16px;padding:11px 14px;font-size:14.5px;color:#1c2133;line-height:1.55}' +
      '.ar{direction:rtl;text-align:right;margin-top:6px;color:#4b5270;font-size:14px}' +
      '.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}' +
      '.chip{border:1.5px solid #e3e5ee;background:#fff;border-radius:99px;padding:7px 13px;font-size:13.5px;cursor:pointer;color:' + NAVY + ';font-weight:600;transition:all .15s}' +
      '.chip:hover{border-color:' + RED + ';color:' + RED + ';transform:translateY(-1px)}' +
      '.go{margin-top:14px;width:100%;border:0;border-radius:14px;padding:12px;background:' + RED + ';color:#fff;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(214,8,59,.35)}' +
      '.go:hover{filter:brightness(1.07)}' +
      '.ft{font-size:11px;color:#9aa0b4;text-align:center;margin-top:10px}' +
      '.hide{display:none}' +
      '.tag{display:inline-block;background:' + RED + ';color:#fff;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700;margin-bottom:6px}' +
      '</style>' +
      '<div class="card hide" id="card"><div class="hd"><img src="' + AVATAR + '" alt=""><div><b>Layla · ليلى</b><small><i></i>Umniah AI assistant · online now</small></div><button class="x" id="x" aria-label="Close">✕</button></div>' +
      '<div class="bd"><div class="msg" id="msg">Hi! I\'m Layla 👋 I can book your fiber installation, check your bill or start an eSIM, in under a minute.' +
      '<div class="ar">أهلين! أنا ليلى من أمنية، بقدر أحجزلك تركيب الفايبر أو أشيّك على فاتورتك بأقل من دقيقة.</div></div>' +
      '<div class="chips"><button class="chip" data-m="بدي أركّب فايبر بالبيت">📶 Book fiber</button><button class="chip" data-m="كم فاتورتي هالشهر؟">🧾 My bill</button>' +
      '<button class="chip" data-m="بدي أحوّل خطي لـ eSIM">📱 eSIM</button><button class="chip" data-m="بدي أحكي مع موظف">🎧 Talk to an agent</button></div>' +
      '<button class="go" id="go">Chat with Layla · احكي مع ليلى</button><div class="ft">Powered by Genesys Cloud</div></div></div>' +
      '<button class="btn" id="btn" aria-label="Chat with Layla"><span class="ring"></span><img src="' + AVATAR + '" alt=""><span class="dot"></span></button>';
    var card = r.getElementById('card'), btn = r.getElementById('btn');
    var shown = false;
    function show(v) { shown = v; card.classList.toggle('hide', !v); }
    function open(text) {
      show(false); host.style.display = 'none'; document.documentElement.classList.add('ist-mxg-open');
      Genesys('command', 'Messenger.open', {}, function () {}, function () {});
      if (text) {
        var sent = false, send = function () {
          if (sent) return; sent = true;
          Genesys('command', 'MessagingService.sendMessage', { message: text }, function () {}, function () {});
        };
        // send the customer's choice right after Layla's greeting, so she answers it
        Genesys('subscribe', 'MessagingService.messagesReceived', function (e) {
          var d = (e && e.data) || e || {}, ms = d.messages || (d.message ? [d.message] : []);
          for (var i = 0; i < ms.length; i++) { if (ms[i] && ms[i].direction === 'Outbound') { setTimeout(send, 900); return; } }
        });
        setTimeout(send, 12000);
      }
    }
    btn.onclick = function () { show(!shown); };
    r.getElementById('x').onclick = function () { show(false); };
    r.getElementById('go').onclick = function () { open(''); };
    Array.prototype.forEach.call(r.querySelectorAll('.chip'), function (c) { c.onclick = function () { open(c.getAttribute('data-m')); }; });
    Genesys('subscribe', 'Messenger.ready', function () { Genesys('command', 'Launcher.hide', {}, function () {}, function () {}); });
    Genesys('subscribe', 'Launcher.visible', function () { Genesys('command', 'Launcher.hide', {}, function () {}, function () {}); });
    Genesys('subscribe', 'Messenger.opened', function () { document.documentElement.classList.add('ist-mxg-open'); host.style.display = 'none'; });
    Genesys('subscribe', 'Messenger.closed', function () { document.documentElement.classList.remove('ist-mxg-open'); host.style.display = 'block'; });
    // Predictive Engagement: when Genesys qualifies this visitor (fiber page), Layla shows the action map's own invite text
    Genesys('subscribe', 'Journey.qualifiedWebMessagingOffer', function (e) {
      var t = (((e || {}).data || {}).engageContent || {}).offerText || '';
      if (!t || host.style.display === 'none') return;
      var m = t.match(/^([^A-Za-z]*?)\s*([A-Za-z].*)$/), ar = m ? m[1].trim() : '', en = m ? m[2].trim() : t;
      var E = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      r.getElementById('msg').innerHTML = '<span class="tag">📶 Fiber · فايبر</span><br>' + E(en) + (ar ? '<div class="ar">' + E(ar) + '</div>' : '');
      card.classList.remove('hide'); card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; shown = true;
    });
    // Gentle welcome on pages other than fiber (the fiber page shows the Genesys predictive invite instead)
    if (!/\/fiber|فايبر/i.test(decodeURIComponent(location.pathname))) setTimeout(function () { if (!shown && host.style.display !== 'none') show(true); }, 4000);
  }

  function start() { bootGenesys(); if (document.body) ui(); else document.addEventListener('DOMContentLoaded', ui); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
