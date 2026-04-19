import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.logo}>
        <span className={styles.logoMain}>D'Orca</span>
        <span className={styles.logoSub}>Dil se Deshi</span>
      </a>
      <ul className={styles.links}>
        <li><a href="#story">Our Story</a></li>
        <li><a href="#drinks">The Drinks</a></li>
      </ul>
      <span className={styles.comingSoon}>Coming Soon</span>
    </nav>
  );
}
