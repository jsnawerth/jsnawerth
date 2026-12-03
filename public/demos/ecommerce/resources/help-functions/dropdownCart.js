export const toggleCartOrWishlist = () => {
    const cartBtns = document.querySelectorAll('.cartDropdown');
    const cartMenu = document.querySelector('.cart-container');
    const wishBtns = document.querySelectorAll('.wishDropdown');
    const wishMenu = document.querySelector('.wishlist-container');
    const closeMenu = (menu, buttons) => {
      menu.classList.remove('showMenu');
      buttons.forEach(button => button.setAttribute('aria-expanded', 'false'));
    };
  
    cartBtns.forEach((cartBtn) => {
      cartBtn.addEventListener('click', () => {
        closeMenu(wishMenu, wishBtns);
        const isOpen = !cartMenu.classList.contains('showMenu');
        cartMenu.classList.toggle('showMenu', isOpen);
        cartBtn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  
    wishBtns.forEach((wishBtn) => {
      wishBtn.addEventListener('click', () => {
        closeMenu(cartMenu, cartBtns);
        const isOpen = !wishMenu.classList.contains('showMenu');
        wishMenu.classList.toggle('showMenu', isOpen);
        wishBtn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  if(document.getElementById('container')){
    document.addEventListener('click', (event) => {
      const clickedElement = event.target;
      let clickedInside = false;
      cartBtns.forEach((cartBtn) => {
        if (cartBtn.contains(clickedElement)) {
          clickedInside = true;
        }
      });
      wishBtns.forEach((wishBtn) => {
        if (wishBtn.contains(clickedElement)) {
          clickedInside = true;
        }
      });
  
      if (!clickedInside && cartMenu.classList.contains('showMenu') && !cartMenu.contains(clickedElement) && !clickedElement.classList.contains('cartBtn')) {
        closeMenu(cartMenu, cartBtns);
      }

      if (!clickedInside && wishMenu.classList.contains('showMenu') && !wishMenu.contains(clickedElement) && !clickedElement.classList.contains('wishlistBtn')) {
        closeMenu(wishMenu, wishBtns);
      }
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu(cartMenu, cartBtns);
      closeMenu(wishMenu, wishBtns);
    }
  });
    
  };
  