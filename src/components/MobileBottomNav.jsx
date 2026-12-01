import { Link, useRouter } from '../context/RouterContext.jsx';
import './MobileBottomNav.css';

const BOTTOM_NAV_ITEMS = [
  {
    label: 'Home',
    to: '/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H15V14.5H9V21H4C3.45 21 3 20.55 3 20V10.5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'Company',
    to: '/company',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
      </svg>
    ),
  },
  {
    label: 'Expertise',
    to: '/expertise',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7H20V19C20 19.55 19.55 20 19 20H5C4.45 20 4 19.55 4 19V7Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M3 4H21V7H3V4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M10 12H14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'BitElevate',
    to: '/bitelevate',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4L3 9L12 14L21 9L12 4Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M7 11.5V16.5C7 18.2 9.2 19.5 12 19.5C14.8 19.5 17 18.2 17 16.5V11.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M4 7L12 13L20 7"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function MobileBottomNav() {
  const { currentPath } = useRouter();

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      <ul className="mobile-bottom-list">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = currentPath === item.to;
          return (
            <li key={item.to} className="mobile-bottom-item">
              <Link
                to={item.to}
                className={`mobile-bottom-link${isActive ? ' is-active' : ''}`}
              >
                <span className="mobile-bottom-icon">{item.icon}</span>
                <span className="mobile-bottom-label">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
