import { actualizarContadorNav } from './favoritos.js';
import { actualizarNavAuth } from './auth.js';

export function initNavbar() {
  // Hamburger menu
  const hamburger = document.querySelector('.navbar__hamburger');
  const links = document.querySelector('.navbar__links');
  hamburger?.addEventListener('click', () => links?.classList.toggle('open'));

  // Marcar link activo
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  actualizarContadorNav();
  actualizarNavAuth();
}
