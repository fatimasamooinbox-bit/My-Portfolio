(() => {
  const themeBtn = document.getElementById('themeBtn');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  const setThemeButton = () => {
    const isLight = document.body.classList.contains('light-mode');
    if (!themeBtn) return;
    themeBtn.innerHTML = isLight ? '☾ <span>Dark</span>' : '☼ <span>Light</span>';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  };

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      setThemeButton();
    });
    setThemeButton();
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (formNote) {
        formNote.textContent = 'Thanks! This demo form validated your message, but it does not send it yet. Connect a form service or backend to receive submissions.';
      }
      form.reset();
    });
  }
})();
