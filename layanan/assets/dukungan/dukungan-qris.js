(() => {
  'use strict';

  const script = document.currentScript;
  const base = new URL('.', script.src);

  const cssPath = new URL('dukungan-qris.css', base).href;
  const qrisPath = new URL('qris-fixweb.jpeg', base).href;

  const coffeeIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="22" height="22"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round">
      <path d="M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z"/>
      <path d="M17 9h2a3 3 0 0 1 0 6h-2"/>
      <path d="M6 2v3"/>
      <path d="M10 2v3"/>
      <path d="M14 2v3"/>
    </svg>
  `;

  const closeIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="20" height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  `;

  function init() {
    if (document.getElementById('fw-support')) return;

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = cssPath;
    document.head.appendChild(css);

    const root = document.createElement('div');
    root.id = 'fw-support';

    root.innerHTML = `
      <button type="button"
        class="fw-support-trigger"
        aria-label="Dukung"
        aria-haspopup="dialog">
        ${coffeeIcon}
        <span>Dukung</span>
      </button>

      <div class="fw-support-overlay" hidden>
        <div class="fw-support-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fw-support-title">

          <button type="button"
            class="fw-support-close"
            aria-label="Tutup">
            ${closeIcon}
          </button>

          <div class="fw-support-heading">
            <span class="fw-support-coffee">
              ${coffeeIcon}
            </span>
            <h2 id="fw-support-title">
              Traktir pengembangnya, yuk!
            </h2>
          </div>

          <p class="fw-support-description">
            Dukungan sukarela Anda membantu
            developer terus berkarya 🤍
          </p>

          <div class="fw-support-qris">
            <img src="${qrisPath}"
              alt="QRIS FixWeb.ID"
              draggable="false">
          </div>

          <div class="fw-support-brand">
            FixWeb.ID
          </div>

          <p class="fw-support-caption">
            Scan melalui aplikasi pembayaran
            yang mendukung QRIS.
          </p>

          <div class="fw-support-thanks">
            Terima kasih atas dukungannya 🤍
          </div>

        </div>
      </div>
    `;

    document.body.appendChild(root);

    const trigger = root.querySelector('.fw-support-trigger');
    const overlay = root.querySelector('.fw-support-overlay');
    const close = root.querySelector('.fw-support-close');

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;
    let previousOverflow = '';

    function openModal() {
      previousOverflow = document.body.style.overflow;
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      close.focus();
    }

    function closeModal() {
      overlay.hidden = true;
      document.body.style.overflow = previousOverflow;
      trigger.focus();
    }

    trigger.addEventListener('click', () => {
      if (moved) {
        moved = false;
        return;
      }
      openModal();
    });

    close.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.hidden) {
        closeModal();
      }
    });

    trigger.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;

      const rect = trigger.getBoundingClientRect();

      dragging = true;
      moved = false;

      startX = e.clientX;
      startY = e.clientY;
      originX = rect.left;
      originY = rect.top;

      trigger.setPointerCapture(e.pointerId);
    });

    trigger.addEventListener('pointermove', (e) => {
      if (!dragging) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (Math.abs(dx) + Math.abs(dy) < 8 && !moved) {
        return;
      }

      moved = true;

      const maxX = window.innerWidth - trigger.offsetWidth;
      const maxY = window.innerHeight - trigger.offsetHeight;

      const x = Math.max(8, Math.min(maxX - 8, originX + dx));
      const y = Math.max(8, Math.min(maxY - 8, originY + dy));

      trigger.style.left = x + 'px';
      trigger.style.top = y + 'px';
      trigger.style.right = 'auto';
      trigger.style.bottom = 'auto';
    });

    function finishDrag() {
      if (!dragging) return;

      dragging = false;

      if (!moved) return;

      const rect = trigger.getBoundingClientRect();

      trigger.style.top = rect.top + 'px';
      trigger.style.bottom = 'auto';

      if (rect.left + rect.width / 2 < window.innerWidth / 2) {
        trigger.style.left = '16px';
        trigger.style.right = 'auto';
      } else {
        trigger.style.left = 'auto';
        trigger.style.right = '16px';
      }
    }

    trigger.addEventListener('pointerup', finishDrag);
    trigger.addEventListener('pointercancel', finishDrag);

    window.addEventListener('resize', () => {
      const rect = trigger.getBoundingClientRect();

      if (rect.top > window.innerHeight - rect.height) {
        trigger.style.top =
          Math.max(8, window.innerHeight - rect.height - 16) + 'px';
        trigger.style.bottom = 'auto';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
