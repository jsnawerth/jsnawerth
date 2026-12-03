const menuBox = document.getElementById('menu');
const menuList = document.getElementById('list-menu');

function setMenuOpen(isOpen) {
  menuList.classList.toggle('is-open', isOpen);
  menuList.setAttribute('aria-hidden', String(!isOpen));
  menuBox.setAttribute('aria-expanded', String(isOpen));
  menuBox.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}

menuBox.addEventListener('click', function () {
  setMenuOpen(menuBox.getAttribute('aria-expanded') !== 'true');
});

menuList.addEventListener('click', function (event) {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && menuBox.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuBox.focus();
  }
});

window.matchMedia('(min-width: 861px)').addEventListener('change', function (event) {
  if (event.matches) setMenuOpen(false);
});

    