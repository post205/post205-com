(function () {
  // A quiet note, not a consent wall: the site stores one flag (that the note was seen).
  // Bottom-left, small, fades in after a pause, fades out on its own. 2026-11-03.
  if (localStorage.getItem('cookie-ok')) return;

  const style = document.createElement('style');
  style.textContent = `
    #cookie-banner {
      position: fixed; left: 16px; bottom: 16px; z-index: 180;
      max-width: 300px; box-sizing: border-box;
      display: flex; align-items: center; gap: 12px;
      background: rgba(17,24,26,.92); color: #9fb7b4;
      border: 1px solid rgba(255,255,255,.08); border-radius: 8px;
      padding: 9px 10px 9px 12px; font-size: 12px; line-height: 1.4;
      opacity: 0; transform: translateY(6px);
      transition: opacity .5s ease, transform .5s ease;
      pointer-events: none;
    }
    #cookie-banner.cookie-visible { opacity: 1; transform: none; pointer-events: auto; }
    #cookie-banner.cookie-hiding { opacity: 0; transform: translateY(6px); pointer-events: none; }
    .cookie-text a { color: #6fc9ca; text-decoration: none; }
    .cookie-text a:hover { text-decoration: underline; }
    .cookie-btn {
      flex-shrink: 0; background: none; border: 1px solid rgba(255,255,255,.14); color: #d9e6e6;
      border-radius: 6px; padding: 5px 10px; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer;
      min-height: 30px; transition: border-color .15s, color .15s;
    }
    .cookie-btn:hover { border-color: #6fc9ca; color: #fff; }
    @media (max-width: 768px) {
      /* sits above the "Talk to us" bar on phones */
      #cookie-banner { left: 12px; right: 12px; max-width: none; bottom: calc(80px + env(safe-area-inset-bottom, 0px)); }
    }
    @media (prefers-reduced-motion: reduce) { #cookie-banner { transition: none; transform: none; } }
  `;
  document.head.appendChild(style);

  const banner = document.createElement('div');
  banner.id = 'cookie-banner';
  banner.setAttribute('role', 'status');
  banner.innerHTML = `
    <span class="cookie-text">We keep one thing in your browser: that you've seen this note. <a href="/privacy.html">Privacy</a></span>
    <button class="cookie-btn" id="cookie-ok-btn">OK</button>
  `;
  document.body.appendChild(banner);

  let hideTimer = null;
  function dismiss() {
    localStorage.setItem('cookie-ok', '1');
    banner.classList.remove('cookie-visible');
    banner.classList.add('cookie-hiding');
    setTimeout(() => banner.remove(), 500);
  }
  // Appear after the visitor has had a moment with the page; leave on its own after a while.
  setTimeout(() => {
    banner.classList.add('cookie-visible');
    hideTimer = setTimeout(dismiss, 14000);
  }, 2500);

  document.getElementById('cookie-ok-btn').addEventListener('click', function () {
    clearTimeout(hideTimer);
    dismiss();
  });
})();
