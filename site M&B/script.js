/* script.js - Comportamentos:
   - abrir/fechar detalhes nos cards ("Saiba Mais")
   - mobile menu toggle
   - preencher ano no rodapé
   - acessibilidade mínima: foco/aria-expanded
*/

document.addEventListener('DOMContentLoaded', function () {

  // 1) Cards expand/collapse
  const expandButtons = document.querySelectorAll('.expand-btn');
  expandButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.service-card');
      const more = card.querySelector('.card-more');
      const isOpen = !(more.hasAttribute('hidden'));

      if (isOpen) {
        more.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        more.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        // scroll suave para visualização do conteúdo expandido em telas pequenas
        setTimeout(() => {
          more.scrollIntoView({behavior: 'smooth', block: 'nearest'});
        }, 80);
      }
    });
  });

  // 2) Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle && menuToggle.addEventListener('click', () => {
    const open = mobileMenu.getAttribute('aria-hidden') === 'false';
    if (open) {
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileMenu.style.maxHeight = null;
      menuToggle.innerHTML = '&#9776;';
    } else {
      mobileMenu.setAttribute('aria-hidden', 'false');
      mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
      menuToggle.innerHTML = '&times;';
    }
  });

  // 3) Auto-fill year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 4) Close expanded cards when clicking outside (usability)
  document.addEventListener('click', function (e) {
    const isCardClick = e.target.closest('.service-card');
    if (!isCardClick) {
      document.querySelectorAll('.card-more').forEach(m => {
        if (!m.hasAttribute('hidden')) m.setAttribute('hidden', '');
      });
      document.querySelectorAll('.expand-btn').forEach(b => b.setAttribute('aria-expanded','false'));
    }
  });

  // Avoid clicks on card content from closing immediately
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // prevent propagation only if clicking inside
      e.stopPropagation();
    });
  });

});
