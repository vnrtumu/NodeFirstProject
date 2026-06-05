const backdrop = document.querySelector('.backdrop');
const sideDrawer = document.querySelector('.mobile-nav');
const menuToggle = document.querySelector('#side-menu-toggle');

function backdropClickHandler() {
  backdrop.classList.remove('open');
  sideDrawer.classList.remove('open');
}

function menuToggleClickHandler() {
  backdrop.classList.add('open');
  sideDrawer.classList.add('open');
}

if (backdrop && sideDrawer && menuToggle) {
  backdrop.addEventListener('click', backdropClickHandler);
  menuToggle.addEventListener('click', menuToggleClickHandler);
}

// Close mobile menu on close button click if present
const closeMenuBtn = document.querySelector('#side-menu-close');
if (closeMenuBtn) {
  closeMenuBtn.addEventListener('click', backdropClickHandler);
}

// Initialize Lucide icons on page load
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
