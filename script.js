const btn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

function setMenuOpen(isOpen) {
  nav.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  btn.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation menu' : 'Open navigation menu',
  );
}

btn.addEventListener('click', () => {
  setMenuOpen(btn.getAttribute('aria-expanded') !== 'true');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    btn.focus();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();