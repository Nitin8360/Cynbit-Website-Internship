import { useEffect, useRef } from 'react';
import { Link, useRouter } from '../context/RouterContext.jsx';
import './MobileMenu.css';

export default function MobileMenu({
  isOpen,
  links,
  onClose,
  onJoinClick,
  drawerRef,
}) {
  const { currentPath } = useRouter();
  const closeButtonRef = useRef(null);

  // Move focus to the drawer's close button when opened for keyboard accessibility
  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="mobile-menu-overlay" role="presentation">
      <div className="mobile-menu-backdrop" aria-hidden="true" onClick={onClose} />

      <aside
        id="mobile-navigation-drawer"
        ref={drawerRef}
        className="mobile-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu-header">
          <span className="mobile-menu-title">Navigation</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="mobile-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="mobile-menu-nav" aria-label="Mobile navigation links">
          <ul className="mobile-nav-list">
            {links.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`mobile-nav-link${currentPath === item.to ? ' is-active' : ''}`}
                  onClick={onClose}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu-footer">
          <Link to="/contact" className="mobile-btn-join" onClick={onJoinClick}>
            Join Us
          </Link>
        </div>
      </aside>
    </div>
  );
}
