import { useReveal } from '../components/useReveal';
import styles from './About.module.css';

function Bottle() {
  return (
    <svg width="180" height="340" viewBox="0 0 180 340" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="72" y="10" width="36" height="22" rx="4" fill="url(#capGrad)"/>
      <path d="M72 32 Q65 55 58 75 L58 90 Q65 96 90 96 Q115 96 122 90 L122 75 Q115 55 108 32 Z" fill="url(#neckGrad)"/>
      <path d="M58 90 Q40 105 36 130 L36 280 Q36 305 90 310 Q144 305 144 280 L144 130 Q140 105 122 90 Z" fill="url(#bodyGrad)" opacity=".9"/>
      <path d="M62 105 Q54 120 52 145 L52 265 Q55 285 67 290" stroke="rgba(255,255,255,.15)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <rect x="50" y="155" width="80" height="100" rx="3" fill="rgba(255,255,255,.04)" stroke="rgba(201,168,76,.3)" strokeWidth=".5"/>
      <text x="90" y="194" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="18" fontStyle="italic" fill="url(#goldText)">D'Orca</text>
      <line x1="62" y1="202" x2="118" y2="202" stroke="rgba(201,168,76,.3)" strokeWidth=".5"/>
      <text x="90" y="218" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="6" letterSpacing="3" fill="rgba(245,245,240,.4)">PREMIUM</text>
      <text x="90" y="232" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="6" letterSpacing="2" fill="rgba(245,245,240,.3)">BEVERAGE</text>
      <ellipse cx="90" cy="305" rx="50" ry="6" fill="rgba(13,148,136,.2)"/>
      <defs>
        <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a84c"/>
          <stop offset="100%" stopColor="#e8c96b"/>
        </linearGradient>
        <linearGradient id="neckGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0b1f3a"/>
          <stop offset="50%" stopColor="#122d52"/>
          <stop offset="100%" stopColor="#0b1f3a"/>
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#071526"/>
          <stop offset="40%" stopColor="#0e2847"/>
          <stop offset="100%" stopColor="#071526"/>
        </linearGradient>
        <linearGradient id="goldText" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c9a84c"/>
          <stop offset="100%" stopColor="#e8c96b"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function About() {
  const imgRef  = useReveal();
  const textRef = useReveal();

  return (
    <section id="about" className={styles.about}>
      <div className={`${styles.visual} reveal`} ref={imgRef}>
        <div className={styles.visualInner}>
          <div className={styles.bottleWrap}>
            <div className={styles.glow} />
            <Bottle />
          </div>
        </div>
      </div>

      <div className={`${styles.text} reveal`} ref={textRef}>
        <span className="section-label">Our Story</span>
        <h2 className="section-title">
          Born from the{' '}
          <em className="gold-text">Ocean's Edge</em>
        </h2>
        <p>D'Orca was born where salt air meets ancient shores. We believe a great drink should do more than quench — it should transport. Every bottle is a journey into the deep.</p>
        <p>Our master blenders source the rarest sea botanicals, cold-pressing them within hours of harvest. No shortcuts. No compromises. Just pure, extraordinary flavor that respects both the ocean and you.</p>
        <div className={styles.divider} />
      </div>
    </section>
  );
}
