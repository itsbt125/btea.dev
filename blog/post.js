document.addEventListener('DOMContentLoaded', function () {
  if ('querySelector' in document && 'addEventListener' in window) {
    const bar = document.createElement('div');
    bar.id = 'reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    function updateProgress() {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const total = h.scrollHeight - h.clientHeight;
      bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
    }

    document.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  document.querySelectorAll('pre').forEach(function (pre) {
    const code = pre.querySelector('code');
    const text = (code ? code.textContent : pre.textContent) || '';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'copy';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.addEventListener('click', function () {
      const done = function () {
        btn.textContent = 'copied';
        setTimeout(function () { btn.textContent = 'copy'; }, 1200);
      };
      const failed = function () {
        btn.textContent = 'failed';
        setTimeout(function () { btn.textContent = 'copy'; }, 1200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, failed);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var copied = false;
        try { copied = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        if (copied) done(); else failed();
      }
    });
    pre.appendChild(btn);
  });

  if (typeof document.createElement('dialog').showModal === 'function') {
    const dialog = document.createElement('dialog');
    dialog.className = 'image-lightbox';
    dialog.setAttribute('aria-label', 'Enlarged image');

    const enlarged = document.createElement('img');
    enlarged.alt = '';
    dialog.appendChild(enlarged);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'image-lightbox-close';
    closeBtn.textContent = 'close';
    closeBtn.setAttribute('aria-label', 'Close enlarged image');
    dialog.appendChild(closeBtn);

    document.body.appendChild(dialog);

    function closeDialog() {
      if (dialog.open) dialog.close();
    }

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });
    closeBtn.addEventListener('click', closeDialog);
    dialog.addEventListener('close', function () {
      document.documentElement.classList.remove('lightbox-open');
      enlarged.removeAttribute('src');
    });

    document.querySelectorAll('main img').forEach(function (img) {
      if (img.closest('a')) return;

      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Enlarge image: ' + (img.alt || 'image'));

      function open() {
        enlarged.src = img.currentSrc || img.src;
        enlarged.alt = img.alt || '';
        document.documentElement.classList.add('lightbox-open');
        dialog.showModal();
        closeBtn.focus();
      }

      img.addEventListener('click', open);
      img.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });
  }
});