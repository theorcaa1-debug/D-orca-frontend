import { useReveal } from '../components/useReveal';
import styles from './Stats.module.css';

const STATS = [
  { num: '7',    label: 'Signature Flavors' },
  { num: '100%', label: 'Natural Ingredients' },
  { num: '0g',   label: 'Artificial Sugar' },
  { num: '50+',  label: 'Countries Shipped' },
];

export default function Stats() {
  const ref = useReveal();
  return (
    <div className={styles.strip}>
      <div className={`${styles.grid} reveal-stagger`} ref={ref}>
        {STATS.map(s => (
          <div key={s.label}>
            <div className={styles.num}>{s.num}</div>
            <div className={styles.label}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
