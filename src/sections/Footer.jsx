import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>D'Orca</span>
        <p className={styles.tagline}>Dil se Deshi &nbsp;·&nbsp; desi swad dil se yaad</p>
        <div className={styles.socials}>
          {['IG', 'X', 'TK'].map(s => (
            <a key={s} href="#">{s}</a>
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 D'Orca Beverages. All rights reserved.</span>
      </div>
    </footer>
  );
}
