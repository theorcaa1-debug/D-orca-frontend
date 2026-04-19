import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

function Countdown() {
  // Launch date — 30 days from now as a teaser
  const launch = new Date('2026-06-01T00:00:00');
  const calc = () => {
    const diff = launch - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = n => String(n).padStart(2, '0');
  return (
    <div className={styles.countdown}>
      {[['d', 'Days'], ['h', 'Hours'], ['m', 'Minutes'], ['s', 'Seconds']].map(([k, label]) => (
        <div key={k} className={styles.countUnit}>
          {/* key={t[k]} forces React to remount the span each second, replaying flipIn */}
          <span key={t[k]} className={styles.countNum}>{pad(t[k])}</span>
          <span className={styles.countLabel}>{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const particlesRef = useRef(null);
  const blob1Ref     = useRef(null);
  const blob2Ref     = useRef(null);

  // Particle spawn
  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    // Mix of red (anar) and green (kairi) particles
    const colors = ['rgba(192,57,43,.7)', 'rgba(192,57,43,.4)', 'rgba(45,106,31,.6)', 'rgba(212,168,67,.5)'];
    for (let i = 0; i < 28; i++) {
      const el = document.createElement('div');
      el.className = styles.particle;
      const size = Math.random() * 4 + 1;
      el.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration:${Math.random() * 20 + 14}s;
        animation-delay:${Math.random() * -25}s;
      `;
      container.appendChild(el);
    }
  }, []);

  // Parallax blobs on mouse move
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      // Normalised offset from centre (-0.5 to 0.5)
      const nx = (e.clientX / w) - 0.5;
      const ny = (e.clientY / h) - 0.5;

      if (blob1Ref.current) {
        // blob1 follows cursor at 3% intensity
        const x = nx * w * 0.03;
        const y = ny * h * 0.03;
        blob1Ref.current.style.transform = `translate(${x}px, ${y}px) scale(1)`;
      }
      if (blob2Ref.current) {
        // blob2 moves inverse at 2% intensity
        const x = -nx * w * 0.02;
        const y = -ny * h * 0.02;
        blob2Ref.current.style.transform = `translate(${x}px, ${y}px) scale(1)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* background layers */}
      <div className={styles.bg} />
      <div className={styles.blob1} ref={blob1Ref} />
      <div className={styles.blob2} ref={blob2Ref} />
      <div className={styles.vignette} />
      <div className={styles.particles} ref={particlesRef} />

      <div className={styles.content}>
        {/* Hindi tagline above */}
        <p className={styles.devanagari}>कुछ अलग आ रहा है…</p>

        <div className={styles.brandWrap}>
          <span className={styles.brandName}>D'Orca</span>
          <span className={styles.desi}>Dil se Deshi</span>
        </div>

        <h1 className={styles.tagline}>
          desi swad<br />
          <em>dil se yaad</em>
        </h1>

        <p className={styles.sub}>
          Two flavours. A thousand memories.<br />
          Something real. Something yours.
        </p>

        <Countdown />

        <p className={styles.hint}>
          ↓ &nbsp; peek below &nbsp; ↓
        </p>
      </div>

      <div className={styles.scrollHint}>
        <svg width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  );
}
