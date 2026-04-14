import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../containers/auth-context/AuthContext';
import { useCart } from '../../containers/cart-context/CartContext';
import { CATEGORIES } from '../../utils/constants';
import './header.css';

const Header = () => {
  const { currentUser, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login');
  };

  const handleLogoClick = () => {
    navigate('/categories/couches');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <button className="app-header__logo" onClick={handleLogoClick}>
          SITBACK
        </button>

        <nav className="app-header__nav">
          {CATEGORIES.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/categories/${cat.id}`}
              className={({ isActive }) =>
                isActive
                  ? 'app-header__nav-link app-header__nav-link--active'
                  : 'app-header__nav-link'
              }
            >
              {cat.label}
            </NavLink>
          ))}
          <NavLink
            to="/premium"
            className={({ isActive }) =>
              isActive
                ? 'app-header__nav-link app-header__nav-link--active'
                : 'app-header__nav-link'
            }
          >
            PREMIUM *
          </NavLink>
        </nav>

        <div className="app-header__user">
          {currentUser ? (
            <div className="app-header__user-menu">
              <button
                className="app-header__user-btn"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                {currentUser.name} ▾
              </button>
              {dropdownOpen && (
                <div className="app-header__dropdown">
                  <button
                    className="app-header__dropdown-item"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="app-header__login-btn"
              onClick={() => navigate('/login')}
            >
              Login Now
            </button>
          )}
          {cartCount > 0 && (
            <span className="app-header__cart-badge">{cartCount}</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
