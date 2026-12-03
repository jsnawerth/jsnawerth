const menuBox = document.getElementById('menu');
const menuList = document.getElementById('list-menu');

function toggleMenu() {
  const isExpanded = menuBox.getAttribute('aria-expanded') === 'true';
  menuList.style.display = isExpanded ? 'none' : 'block';
  menuBox.setAttribute('aria-expanded', String(!isExpanded));
}

menuBox.addEventListener('click', toggleMenu);

[].forEach.call(document.querySelectorAll('.list-menu'), function (el) {
  el.addEventListener('click', function () {
    menuList.style.display = 'none';
    menuBox.setAttribute('aria-expanded', 'false');
  });
});