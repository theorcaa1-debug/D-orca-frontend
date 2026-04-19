import { useEffect, useRef, useState } from 'react';
import styles from './SplashPopup.module.css';

/* ── Typewriter hook ─────────────────────────────────── */
function useTypewriter(text, delay = 0, speed = 55) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const timeout = setTimeout(() => {
      const id = setInterval(() => {
        setDisplayed(text.slice(0, ++i));
        if (i >= text.length) clearInterval(id);
      }, speed);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay, speed]);
  return displayed;
}

/* ── Mandala SVG ─────────────────────────────────────── */
function Mandala() {
  return (
    <svg className={styles.mandala} viewBox="0 0 400 400" fill="none">
      <circle cx="200" cy="200" r="185" stroke="url(#mg1)" strokeWidth=".6" className={styles.ring1} />
      <circle cx="200" cy="200" r="158" stroke="rgba(212,168,67,.15)" strokeWidth=".5" className={styles.ring2} />
      <circle cx="200" cy="200" r="130" stroke="url(#mg2)" strokeWidth=".7" className={styles.ring3} />
      <circle cx="200" cy="200" r="102" stroke="rgba(212,168,67,.12)" strokeWidth=".5" className={styles.ring4} />
      <circle cx="200" cy="200" r="76"  stroke="url(#mg3)" strokeWidth=".7" className={styles.ring5} />

      {[0,45,90,135,180,225,270,315].map((a, i) => {
        const r  = (Math.PI * a) / 180;
        const x1 = 200 + 76  * Math.cos(r), y1 = 200 + 76  * Math.sin(r);
        const x2 = 200 + 185 * Math.cos(r), y2 = 200 + 185 * Math.sin(r);
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(212,168,67,.1)" strokeWidth=".5"
          style={{ opacity: 0, animation: `fadeEl .5s ${1.5 + i * 0.06}s ease forwards` }} />;
      })}

      {[0,45,90,135,180,225,270,315].map((a, i) => {
        const r = (Math.PI * a) / 180;
        const cx = 200 + 185 * Math.cos(r), cy = 200 + 185 * Math.sin(r);
        return (
          <g key={`d${a}`} transform={`translate(${cx},${cy}) rotate(${a + 45})`}>
            <rect x="-3" y="-3" width="6" height="6" fill="none"
              stroke="rgba(212,168,67,.55)" strokeWidth=".8"
              style={{ opacity: 0, animation: `popEl .4s ${1.7 + i * 0.07}s cubic-bezier(.34,1.56,.64,1) forwards` }} />
          </g>
        );
      })}

      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * 22.5 * Math.PI) / 180;
        return <circle key={`p${i}`}
          cx={200 + 130 * Math.cos(a)} cy={200 + 130 * Math.sin(a)} r="3"
          fill="rgba(212,168,67,.35)"
          style={{ opacity: 0, animation: `popEl .35s ${1.9 + i * 0.04}s cubic-bezier(.34,1.56,.64,1) forwards` }} />;
      })}

      {Array.from({ length: 8 }, (_, i) => {
        const a = ((i * 45 + 22.5) * Math.PI) / 180;
        return <circle key={`ac${i}`}
          cx={200 + 76 * Math.cos(a)} cy={200 + 76 * Math.sin(a)} r="2.5"
          fill="none" stroke="rgba(212,168,67,.45)" strokeWidth=".8"
          style={{ opacity: 0, animation: `popEl .35s ${2.1 + i * 0.05}s cubic-bezier(.34,1.56,.64,1) forwards` }} />;
      })}

      <defs>
        <linearGradient id="mg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#d4a843" stopOpacity=".6"/>
          <stop offset="50%"  stopColor="#f0c765" stopOpacity=".9"/>
          <stop offset="100%" stopColor="#d4a843" stopOpacity=".6"/>
        </linearGradient>
        <linearGradient id="mg2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#d4a843" stopOpacity=".6"/>
          <stop offset="100%" stopColor="#f0c765" stopOpacity=".6"/>
        </linearGradient>
        <linearGradient id="mg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#d4a843" stopOpacity=".5"/>
          <stop offset="100%" stopColor="#f0c765" stopOpacity=".8"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── Enter Orb ───────────────────────────────────────── */
function EnterOrb({ onClick }) {
  return (
    <button className={styles.orb} onClick={onClick} aria-label="Enter site">
      <span className={styles.orbRipple} />
      <span className={styles.orbRipple} style={{ animationDelay: '.7s' }} />
      <span className={styles.orbRipple} style={{ animationDelay: '1.4s' }} />
      <span className={styles.orbCore}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="rgba(245,240,232,.75)" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round"/>
        </svg>
      </span>
    </button>
  );
}

/* ── Main component ──────────────────────────────────── */
export default function SplashPopup() {
  const [visible, setVisible]   = useState(true);
  const [exiting, setExiting]   = useState(false);
  const [showOrb, setShowOrb]   = useState(false);
  const particlesRef            = useRef(null);

  const line1 = useTypewriter('desi swad dil se yaad', 1900, 52);
  const line2 = useTypewriter('कुछ अलग आ रहा है…',    3500, 68);

  // Particles
  useEffect(() => {
    const c = particlesRef.current;
    if (!c) return;
    const colors = ['rgba(212,168,67,.6)','rgba(212,168,67,.3)','rgba(192,57,43,.35)','rgba(245,240,232,.12)'];
    for (let i = 0; i < 20; i++) {
      const el = document.createElement('div');
      el.className = styles.particle;
      const s = Math.random() * 2.5 + .8;
      el.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        animation-duration:${Math.random()*14+10}s;animation-delay:${Math.random()*-16}s;`;
      c.appendChild(el);
    }
  }, []);

  // Show orb after mandala finishes drawing
  useEffect(() => {
    const id = setTimeout(() => setShowOrb(true), 2800);
    return () => clearTimeout(id);
  }, []);

  const enter = () => {
    setExiting(true);
    // Remove from DOM after exit animation completes
    setTimeout(() => setVisible(false), 1000);
  };

  if (!visible) return null;

  return (
    <div className={`${styles.root} ${exiting ? styles.exiting : ''}`}>
      {/* Scan line */}
      <div className={styles.scanLine} />

      {/* Particles */}
      <div className={styles.particles} ref={particlesRef} />

      {/* Center stage */}
      <div className={styles.stage}>

        {/* Mandala wrap */}
        <div className={styles.mandalaWrap}>
          <Mandala />

          {/* Brand text sits inside mandala */}
          <div className={styles.centerText}>
            <p className={styles.brandName}>D'Orca</p>
            <p className={styles.brandDesi}>Dil se Deshi</p>
          </div>
        </div>

        {/* Typewriter */}
        <div className={styles.typeLines}>
          <p className={styles.typeLine1}>
            {line1}<span className={styles.cursor}>|</span>
          </p>
          <p className={styles.typeLine2}>{line2}</p>
        </div>

        {/* Enter orb */}
        {showOrb && (
          <div className={styles.orbWrap}>
            <p className={styles.orbLabel}>Enter</p>
            <EnterOrb onClick={enter} />
          </div>
        )}
      </div>
    </div>
  );
}
