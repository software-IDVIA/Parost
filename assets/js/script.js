// Detectar ?source=appios y desactivar la transparencia del header
if (new URLSearchParams(window.location.search).get('source') === 'appios') {
  document.documentElement.classList.add('source-appios');
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Limpiar el hash de la URL
  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  }

  // 2. Lógica del selector de idiomas
  const trigger = document.querySelector('.dropdown-trigger');
  const menu = document.querySelector('.dropdown-menu');
  const options = menu ? menu.querySelectorAll('li') : [];

  if (trigger && menu) {
    // URLs del tipo /<seccion>/<idioma>.html (p. ej. /privacy/es.html)
    const parts = window.location.pathname.split('/').filter(Boolean);
    const m = (parts.pop() || '').match(/^(en|es)(\.html)?$/);
    const currentLang = m ? m[1] : 'es';
    const goTo = (lang) => lang + '.html' + window.location.search;

    // Inicializar UI del selector
    options.forEach(opt => {
      if (opt.getAttribute('data-value') === currentLang) {
        opt.setAttribute('aria-selected', 'true');
        const span = trigger.querySelector('span');
        if (span) span.textContent = opt.textContent;
      } else {
        opt.setAttribute('aria-selected', 'false');
      }
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.classList.toggle('open');
      trigger.setAttribute('aria-expanded', menu.classList.contains('open'));
    });

    options.forEach(option => {
      option.addEventListener('click', () => {
        const selectedLang = option.getAttribute('data-value');
        if (selectedLang !== currentLang) {
          window.location.href = goTo(selectedLang);
        } else {
          menu.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!trigger.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Lógica del formulario de contacto (ayuda / help)
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name') ? document.getElementById('name').value : '';
      const subject = document.getElementById('subject') ? document.getElementById('subject').value : '';
      const message = document.getElementById('message') ? document.getElementById('message').value : '';
      
      const bodyText = `Nombre: ${name}\n\nMensaje:\n${message}`;
      
      window.location.href = `mailto:developer@idvia.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    });
  }
});
