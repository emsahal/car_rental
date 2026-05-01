import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useToast } from './useToast';
import { useAuth } from '../context/useAuth';

const PageShell = () => {
  const { isAuthenticated, isDealer, user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.info('Signed out.');
    navigate('/', { replace: true });
    setMenuOpen(false);
  };

  const navItems = [
    { label: 'Models', path: '/models' },
    { label: 'Test Drive', path: '/test-drive' },
  ];

  if (isAuthenticated) {
    if (isDealer) {
      navItems.push({ label: 'Dealer Portal', path: '/dealer-dashboard' });
    } else {
      navItems.push({ label: 'Dashboard', path: '/dashboard' });
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="page-shell">
      <nav className="hero-nav">
        <div className="hero-nav-inner">
          <Link to="/" className="hero-brand" style={{ textDecoration: 'none' }}>
            MERCEDES-BENZ
          </Link>

          {/* Desktop links */}
          <div className="hero-links">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hero-actions">
            {isAuthenticated ? (
              <>
                <div className="hero-user-chip">
                  <span className="material-symbols-outlined">person</span>
                  <span>{user?.name || 'Member'}</span>
                </div>
                <button className="hero-logout btn ghost" type="button" onClick={handleLogout}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hero-icon" title="Sign In">
                  <span className="material-symbols-outlined">person</span>
                </Link>
                <Link to="/signup" className="hero-icon" title="Create Account">
                  <span className="material-symbols-outlined">person_add</span>
                </Link>
              </>
            )}

            {/* Hamburger for mobile */}
            <button
              className="hero-hamburger"
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="material-symbols-outlined">
                {menuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <button className="mobile-menu-logout" onClick={handleLogout}>
                <span className="material-symbols-outlined">logout</span>
                Sign out
              </button>
            ) : (
              <>
                <NavLink to="/login" onClick={closeMenu}>Sign In</NavLink>
                <NavLink to="/signup" onClick={closeMenu}>Create Account</NavLink>
              </>
            )}
          </div>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default PageShell;
