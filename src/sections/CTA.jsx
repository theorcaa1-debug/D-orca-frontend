import { useReveal } from '../components/useReveal';
import styles from './CTA.module.css';

export default function CTA() {
  const ref = useReveal();
  return (
    <section id="cta" className={styles.section}>
      <div className={`${styles.inner} reveal`} ref={ref}>
        <span className="section-label">Ready to Dive In?</span>
        <h2 className={styles.title}>
          Order Your <em className="gold-text">First Bottle</em>
        </h2>
        <p className={styles.sub}>
          Free shipping on orders over $60. Every bottle backed by our 30-day satisfaction guarantee.
        </p>
        <div className={styles.btns}>
          <a href="#products" className="btn-primary">Shop Now</a>
          <a href="#about" className="btn-secondary">Learn More</a>
        </div>
      </div>
    </section>
  );
}
