import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';
import { BookOpen } from 'lucide-react';

export function Navbar() {
  const location = useLocation();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span>Yudanto Anas</span>
        </Link>
        <ul className={styles.navLinks}>
          <li>
            <Link
              to="/"
              className={`${styles.navLink} ${
                location.pathname === '/' ? styles.activeLink : ''
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/articles"
              className={`${styles.navLink} ${
                location.pathname.startsWith('/articles') ? styles.activeLink : ''
              }`}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <BookOpen size={16} /> Articles
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
