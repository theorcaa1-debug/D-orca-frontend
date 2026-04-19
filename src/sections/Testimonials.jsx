import { useReveal } from '../components/useReveal';
import styles from './Testimonials.module.css';

const REVIEWS = [
  {
    text: '"Abyssal Blue is unlike anything I\'ve tasted. It\'s refreshing but complex — the kind of drink you slow down to appreciate."',
    name: 'Amara Osei',
    title: 'Food & Beverage Editor, Lagos',
    initial: 'A',
  },
  {
    text: '"I\'ve tried every premium beverage on the market. D\'Orca is the one I keep coming back to. The Golden Tide alone is worth the price."',
    name: 'Marco Silvestri',
    title: 'Sommelier, Milan',
    initial: 'M',
  },
  {
    text: '"The branding is stunning, the taste is even better. Coral Bloom has become a fixture at every one of our rooftop events."',
    name: 'Sofia Andersson',
    title: 'Event Director, Stockholm',
    initial: 'S',
  },
];

export default function Testimonials() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section id="testimonials" className={styles.section}>
      <div className={`${styles.header} reveal`} ref={headRef}>
        <span className="section-label">Reviews</span>
        <h2 className="section-title">
          What People are <em className="gold-text">Saying</em>
        </h2>
      </div>

      <div className={`${styles.grid} reveal-stagger`} ref={gridRef}>
        {REVIEWS.map(r => (
          <div key={r.name} className={styles.card}>
            <div className={styles.stars}>★★★★★</div>
            <p className={styles.text}>{r.text}</p>
            <div className={styles.reviewer}>
              <div className={styles.avatar}>{r.initial}</div>
              <div>
                <div className={styles.reviewerName}>{r.name}</div>
                <div className={styles.reviewerTitle}>{r.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
