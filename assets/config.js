// Set a real, monitored support email before publishing.
window.ADALUU_CONFIG = { supportEmail: "rkaganerbay@gmail.com" };
document.addEventListener('DOMContentLoaded', () => {
 const email = window.ADALUU_CONFIG.supportEmail.trim();
 document.querySelectorAll('[data-contact]').forEach(el => {
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { el.href = 'mailto:' + email; el.textContent = email; el.classList.remove('contact-missing'); }
  else { el.removeAttribute('href'); el.textContent = document.documentElement.lang === 'tr' ? 'Destek e-postası yayın öncesinde tanımlanacaktır.' : 'Support email must be configured before publication.'; }
 });
});
