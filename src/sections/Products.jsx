import { useReveal } from '../components/useReveal';
import styles from './Products.module.css';

const PRODUCTS = [
  {
    badge: 'Signature', badgeType: 'sig',
    name: 'Abyssal Blue',
    desc: 'Our flagship — a crisp blend of deep-sea minerals, wild spirulina, and a whisper of yuzu that lingers long after the last drop.',
    notes: ['Mineral', 'Citrus', 'Refreshing'],
    color: '#14b8a6',
    strokeColor: 'rgba(13,148,136,.3)',
  },
  {
    badge: 'New', badgeType: 'new',
    name: 'Golden Tide',
    desc: 'Sun-warmed pineapple, organic turmeric, and a golden marine extract that ignites your senses from the first sip to the finish.',
    notes: ['Tropical', 'Earthy', 'Vibrant'],
    color: '#e8c96b',
    strokeColor: 'rgba(201,168,76,.3)',
  },
  {
    badge: 'Limited', badgeType: 'ltd',
    name: 'Midnight Surge',
    desc: 'A rare, dark elixir of activated charcoal, blackcurrant, and a secret blend of nocturnal sea herbs. For those who dare.',
    notes: ['Bold', 'Berry', 'Dark'],
    color: 'rgba(200,200,220,.5)',
    strokeColor: 'rgba(148,163,184,.2)',
  },
  {
    badge: 'Signature', badgeType: 'sig',
    name: 'Emerald Current',
    desc: 'Cold-pressed matcha from Japanese coastal farms, blended with light sea salt and a hint of lychee. Clean energy, elevated.',
    notes: ['Matcha', 'Floral', 'Clean'],
    color: '#34d399',
    strokeColor: 'rgba(52,211,153,.25)',
  },
  {
    badge: 'New', badgeType: 'new',
    name: 'Coral Bloom',
    desc: 'Hibiscus, rose water, and a delicate sea foam finish. Light, elegant, and impossibly refreshing — inspired by dawn over the reef.',
    notes: ['Floral', 'Light', 'Delicate'],
    color: '#f472b6',
    strokeColor: 'rgba(244,114,182,.2)',
  },
  {
    badge: 'Limited', badgeType: 'ltd',
    name: 'Amber Storm',
    desc: 'Smoked ginger, raw honey from Icelandic coastal hives, and sparkling water. Bold, warming, and utterly one of a kind.',
    notes: ['Spicy', 'Honey', 'Warming'],
    color: '#fbbf24',
    strokeColor: 'rgba(251,191,36,.2)',
  },
];

function ProductIcon({ color, strokeColor }) {
  return (
    <svg className={styles.icon} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" stroke={strokeColor} strokeWidth="1"/>
      <path d="M20 44 Q26 18 32 16 Q38 18 44 44" stroke={color} strokeWidth="1.5" fill="none" opacity=".8"/>
      <circle cx="32" cy="28" r="6" stroke={color} strokeWidth="1" fill="none" opacity=".5"/>
    </svg>
  );
}

export default function Products() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section id="products" className={styles.section}>
      <div className={`${styles.header} reveal`} ref={headRef}>
        <span className="section-label">The Collection</span>
        <h2 className="section-title">
          Find Your <em className="gold-text">Perfect Sip</em>
        </h2>
      </div>

      <div className={`${styles.grid} reveal-stagger`} ref={gridRef}>
        {PRODUCTS.map(p => (
          <div key={p.name} className={styles.card}>
            <span className={`${styles.badge} ${styles[`badge_${p.badgeType}`]}`}>{p.badge}</span>
            <ProductIcon color={p.color} strokeColor={p.strokeColor} />
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.desc}>{p.desc}</p>
            <div className={styles.notes}>
              {p.notes.map(n => <span key={n} className={styles.tag}>{n}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
