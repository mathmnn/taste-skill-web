import './style.css';

const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const mobileLinks = mobileMenu?.querySelectorAll<HTMLAnchorElement>('a');
const year = document.querySelector<HTMLSpanElement>('#year');
const comingSoonStatus = document.querySelector<HTMLParagraphElement>('[data-coming-soon-status]');
const comingSoonButtons = document.querySelectorAll<HTMLButtonElement>('[data-coming-soon]');

if (year) {
  year.textContent = new Date().getFullYear().toString();
}

function setMobileMenu(open: boolean): void {
  if (!menuButton || !mobileMenu) return;

  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu.classList.toggle('hidden', !open);
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMobileMenu(!isOpen);
});

mobileLinks?.forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMobileMenu(false);
  }
});

comingSoonButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (comingSoonStatus) {
      comingSoonStatus.textContent = 'This project will be presented soon.';
    }
  });
});

const revealElements = document.querySelectorAll<HTMLElement>('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}