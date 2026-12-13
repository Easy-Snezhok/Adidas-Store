import './MobileBottomNav.css';

function MobileBottomNav({
  currentPage,
  changePage,
  openCart,
  openAuth,
  user,
  cartCount,
  favCount
}) {
  const handleProfileClick = () => {
    if (user) {
      changePage('profile');
    } else {
      openAuth();
    }
  };

  return (
    <nav className="mobile-bottom-nav">
      {/* 1. Главная */}
      <button
        type="button"
        className={`bottom-nav-item ${currentPage === 'home' ? 'active' : ''}`}
        onClick={() => changePage('home')}
      >
        <div className="bottom-nav-icon-box">
          <img src="icons/Icon-home.svg" alt="Главная" className="bottom-nav-img-icon" />
        </div>
      </button>

      {/* 2. Каталог */}
      <button
        type="button"
        className={`bottom-nav-item ${currentPage === 'catalog' ? 'active' : ''}`}
        onClick={() => changePage('catalog')}
      >
        <div className="bottom-nav-icon-box">
          <img src="icons/icon-catalog.svg" alt="Каталог" className="bottom-nav-img-icon" />
        </div>
      </button>

      {/* 3. Корзина */}
      <button
        type="button"
        className="bottom-nav-item"
        onClick={openCart}
      >
        <div className="bottom-nav-icon-box">
          <img src="icons/Basket.svg" alt="Корзина" className="bottom-nav-img-icon" />
          {cartCount > 0 && <span className="bottom-nav-badge">{cartCount}</span>}
        </div>
      </button>

      {/* 4. Избранное */}
      <button
        type="button"
        className={`bottom-nav-item ${currentPage === 'favorites' ? 'active' : ''}`}
        onClick={() => changePage('favorites')}
      >
        <div className="bottom-nav-icon-box">
          <img src="icons/icon_heart.svg" alt="Избранное" className="bottom-nav-img-icon" />
          {favCount > 0 && <span className="bottom-nav-badge">{favCount}</span>}
        </div>
      </button>

      {/* 5. Профиль / Вход */}
      <button
        type="button"
        className={`bottom-nav-item ${currentPage === 'profile' ? 'active' : ''}`}
        onClick={handleProfileClick}
      >
        <div className="bottom-nav-icon-box">
          <img src="icons/icon_user.svg" alt="Профиль" className="bottom-nav-img-icon" />
          {user && <span className="bottom-user-online-dot"></span>}
        </div>
      </button>
    </nav>
  );
}

export default MobileBottomNav;