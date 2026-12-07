(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const link = document.querySelector('[data-store]');
  if (!link) return;
  const configured = window.MELOROAM_CONFIG?.appStoreUrl;
  let valid = false;
  try { const url = new URL(configured); valid = url.protocol === 'https:' && url.hostname === 'apps.apple.com'; } catch {}
  if (valid) {
    link.href = configured;
    link.querySelector('small').textContent = 'Download on the';
    return;
  }
  link.addEventListener('click', event => {
    const dialog = document.getElementById('store-modal');
    if (dialog && typeof dialog.showModal === 'function') { event.preventDefault(); dialog.showModal(); }
  });
})();
