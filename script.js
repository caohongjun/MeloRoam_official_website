(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const link = document.querySelector('[data-store]');
  if (!link) return;
  const configured = window.MELOROAM_CONFIG?.appStoreUrl;
  try {
    const url = new URL(configured);
    if (url.protocol === 'https:' && url.hostname === 'apps.apple.com') link.href = configured;
  } catch {}
})();
