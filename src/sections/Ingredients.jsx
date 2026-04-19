import { useReveal } from '../components/useReveal';
import styles from './Ingredients.module.css';

const ITEMS = [
  {
    title: 'Deep Ocean Minerals',
    desc: 'Harvested from 3,000m below the Pacific, rich in electrolytes and trace elements your body craves.',
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" stroke="#14b8a6" fill="none">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 8v8M8 12h8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Solar-Dried Botanicals',
    desc: 'Hand-selected herbs dried under Mediterranean sun — no heat processing, maximum bioavailability.',
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" stroke="#14b8a6" fill="none">
        <circle cx="12" cy="12" r="4"/>
        <line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/>
        <line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/>
        <line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/>
      </svg>
    ),
  },
  {
    title: 'Wild Sea Botanicals',
    desc: 'Rare coastal plants rich in antioxidants, sourced from protected pristine shorelines.',
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" stroke="#14b8a6" fill="none">
        <path d="M17 8C8 10 5.9 16.17 3.82 19.57A1 1 0 004.7 21C7.1 20 9.6 18 12 15c1.08 1.08 1.63 2.2 1.81 3.19A7 7 0 0017 8z"/>
      </svg>
    ),
  },
  {
    title: 'Zero Artificial Additives',
    desc: 'No synthetic flavors, no artificial colors, no preservatives. What you taste is exactly what exists in nature.',
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" stroke="#14b8a6" fill="none">
        <path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>
      </svg>
    ),
  },
];

export default function Ingredients() {
  const textRef   = useReveal();
  const visualRef = useReveal();

  return (
    <section id="ingredients" className={styles.section}>
      <div className={`reveal`} ref={textRef}>
        <span className="section-label">What's Inside</span>
        <h2 className="section-title">
          Nature's Finest,<br /><em className="gold-text">Uncompromised</em>
        </h2>
        <div className={styles.list}>
          {ITEMS.map(item => (
            <div key={item.title} className={styles.item}>
              <div className={styles.iconWrap}>{item.icon}</div>
              <div>
                <div className={styles.itemTitle}>{item.title}</div>
                <div className={styles.itemDesc}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${styles.visual} reveal`} ref={visualRef}>
        <div className={`${styles.ring} ${styles.ring1}`} />
        <div className={`${styles.ring} ${styles.ring2}`} />
        <div className={`${styles.ring} ${styles.ring3}`} />
        <span className={styles.emblem}>D</span>
      </div>
    </section>
  );
}
