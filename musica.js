/* Musica do HorizonteCraft. Navegador nenhum deixa tocar som sozinho: comeca no primeiro toque na pagina. */
(function () {
  var a = new Audio('musica.mp3'), b = document.createElement('button'), s = window.sessionStorage;
  function ler(k) { try { return s.getItem(k); } catch (e) { return null; } }
  function por(k, v) { try { s.setItem(k, v); } catch (e) {} }
  a.loop = true; a.volume = 0.35; a.preload = 'none';
  b.type = 'button'; b.className = 'som';
  b.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:9;font:700 20px "Trebuchet MS",sans-serif;color:#fff6df;background:#2c2145;border:3px solid #000;box-shadow:inset 2px 2px 0 #ffffff33,0 4px 0 #0008;width:50px;height:50px;padding:0;cursor:pointer';
  function ver() { b.textContent = a.paused ? '♪' : '❚❚'; b.title = a.paused ? 'Tocar música' : 'Pausar música'; b.setAttribute('aria-label', b.title); }
  function tocar() { var t = +ler('hc_t') || 0; if (t && a.currentTime < 1) a.currentTime = t; var p = a.play(); if (p) p.catch(ver); }
  a.addEventListener('play', ver); a.addEventListener('pause', ver);
  a.addEventListener('timeupdate', function () { por('hc_t', a.currentTime); });
  b.addEventListener('click', function (e) { e.stopPropagation(); if (a.paused) { por('hc_som', '1'); tocar(); } else { por('hc_som', '0'); a.pause(); } });
  function primeiro(e) { document.removeEventListener('click', primeiro); if (e.target !== b && ler('hc_som') !== '0') tocar(); }
  document.addEventListener('click', primeiro);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { b.dataset.volta = a.paused ? '' : '1'; a.pause(); } else if (b.dataset.volta) tocar(); });
  ver(); document.body.appendChild(b);
})();