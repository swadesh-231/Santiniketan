const root = document.documentElement;
const header = document.querySelector('.header');
const menuButton = document.querySelector('.menu-button');
const behindMenu = document.querySelectorAll('.skip, main, .footer');
const desktop = window.matchMedia('(min-width: 821px)');

// Header turns solid once the page has moved off the top.
new IntersectionObserver(([entry]) => {
  header.classList.toggle('is-solid', !entry.isIntersecting);
}).observe(document.querySelector('#top-sentinel'));

// Mobile menu
function setMenu(open) {
  header.classList.toggle('menu-open', open);
  root.classList.toggle('no-scroll', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-button__label').textContent = open ? 'Close' : 'Menu';
  behindMenu.forEach((el) => { el.inert = open; });
}

const menuIsOpen = () => header.classList.contains('menu-open');

menuButton.addEventListener('click', () => setMenu(!menuIsOpen()));

header.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuIsOpen()) {
    setMenu(false);
    menuButton.focus();
  }
});

desktop.addEventListener('change', () => setMenu(false));

// Scroll reveal. Only elements still below the fold are hidden, so nothing
// flashes on load and the page stays readable if this never runs.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      entry.target.classList.remove('is-pending');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('is-pending');
    observer.observe(el);
  });
}
