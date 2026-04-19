import { useEffect, useRef } from 'react';
import { useReveal } from '../components/useReveal';
import styles from './Drinks.module.css';

function AnarIcon() {
  return (
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.drinkSvg}>
      {/* glow */}
      <ellipse cx="60" cy="145" rx="38" ry="7" fill="rgba(192,57,43,.25)" />
      {/* body */}
      <path d="M30 65 Q22 80 20 105 Q18 135 60 140 Q102 135 100 105 Q98 80 90 65 Z"
        fill="url(#anarBody)" opacity=".95"/>
      {/* neck */}
      <path d="M44 40 Q40 55 30 65 L90 65 Q80 55 76 40 Z" fill="url(#anarNeck)"/>
      {/* cap */}
      <rect x="42" y="22" width="36" height="20" rx="4" fill="url(#anarCap)"/>
      {/* crown leaves */}
      <path d="M60 22 C60 22 55 10 48 8 C54 12 56 18 60 22Z" fill="#2d6a1f" opacity=".8"/>
      <path d="M60 22 C60 22 65 10 72 8 C66 12 64 18 60 22Z" fill="#2d6a1f" opacity=".8"/>
      <path d="M60 22 C60 22 60 8 60 4 C60 8 60 14 60 22Z" fill="#4caf50" opacity=".7"/>
      {/* seeds/texture */}
      <circle cx="45" cy="95" r="3.5" fill="rgba(255,107,107,.35)"/>
      <circle cx="57" cy="88" r="3"   fill="rgba(255,107,107,.3)"/>
      <circle cx="68" cy="95" r="3.5" fill="rgba(255,107,107,.35)"/>
      <circle cx="50" cy="107" r="3"  fill="rgba(255,107,107,.3)"/>
      <circle cx="63" cy="110" r="3.5" fill="rgba(255,107,107,.35)"/>
      <circle cx="75" cy="100" r="3"  fill="rgba(255,107,107,.3)"/>
      {/* label bg */}
      <rect x="34" y="72" width="52" height="55" rx="3"
        fill="rgba(255,255,255,.04)" stroke="rgba(192,57,43,.3)" strokeWidth=".6"/>
      {/* label text */}
      <text x="60" y="96" textAnchor="middle"
        fontFamily="Playfair Display,serif" fontSize="11" fontStyle="italic"
        fill="url(#anarGold)">D'Orca</text>
      <line x1="40" y1="102" x2="80" y2="102" stroke="rgba(192,57,43,.3)" strokeWidth=".5"/>
      <text x="60" y="114" textAnchor="middle"
        fontFamily="Inter,sans-serif" fontSize="5.5" letterSpacing="2.5"
        fill="rgba(245,240,232,.4)">ANARDANA</text>
      {/* shine */}
      <path d="M36 78 Q33 95 34 115" stroke="rgba(255,255,255,.1)" strokeWidth="2"
        fill="none" strokeLinecap="round"/>
      <defs>
        <linearGradient id="anarBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="#6b0f0f"/>
          <stop offset="45%" stopColor="#a01818"/>
          <stop offset="100%" stopColor="#6b0f0f"/>
        </linearGradient>
        <linearGradient id="anarNeck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="#500c0c"/>
          <stop offset="50%" stopColor="#7a1010"/>
          <stop offset="100%" stopColor="#500c0c"/>
        </linearGradient>
        <linearGradient id="anarCap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a843"/>
          <stop offset="100%" stopColor="#f0c765"/>
        </linearGradient>
        <linearGradient id="anarGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d4a843"/>
          <stop offset="100%" stopColor="#f0c765"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function KairiIcon() {
  return (
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.drinkSvg}>
      {/* glow */}
      <ellipse cx="60" cy="145" rx="38" ry="7" fill="rgba(45,106,31,.25)" />
      {/* body */}
      <path d="M30 65 Q22 80 20 105 Q18 135 60 140 Q102 135 100 105 Q98 80 90 65 Z"
        fill="url(#kairiBody)" opacity=".95"/>
      {/* neck */}
      <path d="M44 40 Q40 55 30 65 L90 65 Q80 55 76 40 Z" fill="url(#kairiNeck)"/>
      {/* cap */}
      <rect x="42" y="22" width="36" height="20" rx="4" fill="url(#kairiCap)"/>
      {/* mango leaf */}
      <path d="M60 22 C55 14 44 6 40 4 C46 8 54 14 60 22Z" fill="#2d6a1f" opacity=".85"/>
      <path d="M60 22 C65 14 76 6 80 4 C74 8 66 14 60 22Z" fill="#4caf50" opacity=".75"/>
      {/* texture lines — mango skin */}
      <path d="M38 80 Q36 105 38 125" stroke="rgba(139,195,74,.12)" strokeWidth="1.5"
        fill="none" strokeLinecap="round"/>
      <path d="M50 72 Q48 105 50 130" stroke="rgba(139,195,74,.1)" strokeWidth="1"
        fill="none" strokeLinecap="round"/>
      {/* label bg */}
      <rect x="34" y="72" width="52" height="55" rx="3"
        fill="rgba(255,255,255,.04)" stroke="rgba(45,106,31,.35)" strokeWidth=".6"/>
      {/* label text */}
      <text x="60" y="96" textAnchor="middle"
        fontFamily="Playfair Display,serif" fontSize="11" fontStyle="italic"
        fill="url(#kairiGold)">D'Orca</text>
      <line x1="40" y1="102" x2="80" y2="102" stroke="rgba(45,106,31,.35)" strokeWidth=".5"/>
      <text x="60" y="114" textAnchor="middle"
        fontFamily="Inter,sans-serif" fontSize="5" letterSpacing="2"
        fill="rgba(245,240,232,.4)">KACHI KAIRI</text>
      {/* shine */}
      <path d="M36 78 Q33 95 34 115" stroke="rgba(255,255,255,.1)" strokeWidth="2"
        fill="none" strokeLinecap="round"/>
      <defs>
        <linearGradient id="kairiBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="#1a3d10"/>
          <stop offset="45%" stopColor="#2d5e1a"/>
          <stop offset="100%" stopColor="#1a3d10"/>
        </linearGradient>
        <linearGradient id="kairiNeck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="#142e0c"/>
          <stop offset="50%" stopColor="#1f4a12"/>
          <stop offset="100%" stopColor="#142e0c"/>
        </linearGradient>
        <linearGradient id="kairiCap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a843"/>
          <stop offset="100%" stopColor="#f0c765"/>
        </linearGradient>
        <linearGradient id="kairiGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d4a843"/>
          <stop offset="100%" stopColor="#f0c765"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Magnetic hover hook — attach to a card ref */
function useMagneticHover(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // Offset from card centre, normalised to ±1
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      // Cap at ±8px
      const maxPx = 8;
      el.style.transform = `translateY(-8px) translate(${dx * maxPx}px, ${dy * maxPx}px)`;
    };

    const handleLeave = () => {
      el.style.transform = '';
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [ref]);
}

export default function Drinks() {
  const headRef  = useReveal();
  const gridRef  = useReveal();
  const anarRef  = useRef(null);
  const kairiRef = useRef(null);

  useMagneticHover(anarRef);
  useMagneticHover(kairiRef);

  return (
    <section id="drinks" className={styles.section}>
      <div className={`reveal`} ref={headRef}>
        <span className={styles.label}>The Drinks</span>
        <h2 className={styles.heading}>
          Sirf do.<br />
          <em>Par kaafi hai.</em>
        </h2>
        <p className={styles.subhead}>Only two flavours — both rooted in desi memory.</p>
      </div>

      <div className={`${styles.grid} reveal-stagger`} ref={gridRef}>

        {/* Anardana */}
        <div className={`${styles.card} ${styles.anar}`} ref={anarRef}>
          <div className={styles.cardGlow} style={{ background: 'radial-gradient(circle, rgba(192,57,43,.35), transparent 65%)' }} />
          <div className={styles.bottleWrap}>
            <AnarIcon />
          </div>
          <div className={styles.cardBody}>
            <span className={styles.cardTag} style={{ color: '#e74c3c', borderColor: 'rgba(192,57,43,.35)' }}>Anardana</span>
            <h3 className={styles.cardName}>अनारदाना</h3>
            <p className={styles.cardDesc}>
              That sharp, sweet-tart bite of dried pomegranate seeds you'd find at nani's — now in a bottle. Bold, tangy, unforgettable.
            </p>
            <div className={styles.flavorNotes}>
              <span style={{ background: 'rgba(192,57,43,.12)', borderColor: 'rgba(192,57,43,.25)', color: '#e74c3c' }}>Tangy</span>
              <span style={{ background: 'rgba(192,57,43,.12)', borderColor: 'rgba(192,57,43,.25)', color: '#e74c3c' }}>Bold</span>
              <span style={{ background: 'rgba(192,57,43,.12)', borderColor: 'rgba(192,57,43,.25)', color: '#e74c3c' }}>Desi</span>
            </div>
            <div className={styles.comingTag}>
              <span>●</span> Coming Soon
            </div>
          </div>
        </div>

        {/* Kachi Kairi */}
        <div className={`${styles.card} ${styles.kairi}`} ref={kairiRef}>
          <div className={styles.cardGlow} style={{ background: 'radial-gradient(circle, rgba(45,106,31,.35), transparent 65%)' }} />
          <div className={styles.bottleWrap}>
            <KairiIcon />
          </div>
          <div className={styles.cardBody}>
            <span className={styles.cardTag} style={{ color: '#4caf50', borderColor: 'rgba(45,106,31,.35)' }}>Kachi Kairi</span>
            <h3 className={styles.cardName}>कच्ची कैरी</h3>
            <p className={styles.cardDesc}>
              The raw mango of summer afternoons — sour, chatpata, and everything garam season felt like as a kid. Exactly as you remember.
            </p>
            <div className={styles.flavorNotes}>
              <span style={{ background: 'rgba(45,106,31,.12)', borderColor: 'rgba(45,106,31,.3)', color: '#4caf50' }}>Sour</span>
              <span style={{ background: 'rgba(45,106,31,.12)', borderColor: 'rgba(45,106,31,.3)', color: '#4caf50' }}>Chatpata</span>
              <span style={{ background: 'rgba(45,106,31,.12)', borderColor: 'rgba(45,106,31,.3)', color: '#4caf50' }}>Summer</span>
            </div>
            <div className={styles.comingTag}>
              <span>●</span> Coming Soon
            </div>
          </div>
        </div>

      </div>

      {/* bottom teaser line */}
      <div className={styles.teaser}>
        <p>— No artificial nonsense. Just real desi flavour. —</p>
      </div>
    </section>
  );
}
