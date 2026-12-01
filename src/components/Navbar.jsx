import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext.jsx';
import MobileMenu from './MobileMenu.jsx';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Company', to: '/company' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'BitElevate', to: '/bitelevate' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

const MOBILE_BREAKPOINT_QUERY = '(max-width: 1120px)';

export default function Navbar() {
  const { currentPath } = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Close menu on Escape key and restore focus to the toggle button
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Lock background body scroll while mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  // Automatically close mobile drawer if viewport expands back to desktop width
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY);

    const handleBreakpointChange = (event) => {
      if (!event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleBreakpointChange);
    return () => mediaQuery.removeEventListener('change', handleBreakpointChange);
  }, []);

  // Close drawer when clicking outside both the drawer and the toggle button
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handlePointerDown = (event) => {
      const target = event.target;
      const clickedInsideDrawer = drawerRef.current?.contains(target);
      const clickedToggle = toggleButtonRef.current?.contains(target);

      if (!clickedInsideDrawer && !clickedToggle) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isMenuOpen]);

  const handleJoinAction = () => {
    closeMenu();
  };

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" aria-label="Cynbit Technologies Home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="#064E3B" />
              <path
                d="M19.5 10.2C18.3 8.8 16.5 8 14.4 8C10.8 8 8 10.7 8 14C8 17.3 10.8 20 14.4 20C16.6 20 18.4 19.1 19.6 17.6"
                stroke="#2DD4BF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="19.5" cy="14" r="2.1" fill="#FFFFFF" />
            </svg>
          </span>
          <span className="brand-text">
            Cynbit<span className="brand-dot">.</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`nav-link${currentPath === item.to ? ' is-active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-join" onClick={handleJoinAction}>
            Join Us
          </Link>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          className="hamburger-btn"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        links={NAV_LINKS}
        onClose={closeMenu}
        onJoinClick={handleJoinAction}
        drawerRef={drawerRef}
      />
    </header>
  );
}
