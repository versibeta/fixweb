(() => {
  const base = new URL('.', document.currentScript.src);
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('dukungan-qris.css', base);
  document.head.appendChild(style);

  const COFFEE_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'dq-float dq-float--icon';
  button.innerHTML = COFFEE_ICON;
  button.setAttribute('aria-label', 'Dukung Pengembangan');
  button.title = 'Klik untuk QRIS, geser untuk pindah sisi';

  const dialog = document.createElement('dialog');
  dialog.className = 'dq-dialog';
  dialog.setAttribute('aria-label', 'Dukung pengembangan Fixweb.ID');
  dialog.innerHTML = '<button type="button" class="dq-close" aria-label="Tutup">×</button><h2>Dukung Pengembangan</h2><p>Jika layanan ini bermanfaat, Anda dapat memberikan dukungan sukarela melalui QRIS.</p><img alt="QRIS Fixweb.ID"><p>Scan melalui aplikasi pembayaran yang mendukung QRIS. Periksa nama penerima sebelum membayar.</p>';
  dialog.querySelector('img').src = new URL('qris-fixweb.jpeg', base);
  document.body.append(button, dialog);

  let start = null, moved = false;
  button.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY };
    moved = false;
    button.setPointerCapture(e.pointerId);
  });
  button.addEventListener('pointermove', e => {
    if (!start) return;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) moved = true;
    if (moved) {
      const y = Math.max(8, Math.min(window.innerHeight - button.offsetHeight - 8, e.clientY - button.offsetHeight / 2));
      button.style.top = y + 'px';
      button.style.bottom = 'auto';
      button.style.left = Math.max(8, Math.min(window.innerWidth - button.offsetWidth - 8, e.clientX - button.offsetWidth / 2)) + 'px';
      button.style.right = 'auto';
    }
  });
  button.addEventListener('pointerup', e => {
    if (!start) return;
    if (moved) {
      const left = e.clientX < window.innerWidth / 2;
      button.style.left = left ? '12px' : 'auto';
      button.style.right = left ? 'auto' : '12px';
    }
    start = null;
  });
  button.addEventListener('pointercancel', () => {
    start = null;
    moved = false;
  });
  button.addEventListener('click', e => {
    if (moved && e.detail !== 0) {
      moved = false;
      return;
    }
    moved = false;
    dialog.showModal();
  });
  dialog.querySelector('.dq-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    }
  });
})();
