import { useReveal } from '../components/useReveal';
import styles from './Story.module.css';

export default function Story() {
  const ref1 = useReveal();
  const ref2 = useReveal();

  return (
    <section id="story" className={styles.section}>
      <div className={styles.inner}>
        <div className={`reveal ${styles.label}`} ref={ref1}>
          <span className={styles.labelText}>Our Story</span>
        </div>

        <div className={`reveal ${styles.textBlock}`} ref={ref2}>
          <h2 className={styles.heading}>
            Woh purani yaadein,<br />
            <em>woh desi zaika.</em>
          </h2>

          <div className={styles.divider}>
            <span />
            <svg viewBox="0 0 24 24" width="18" fill="none" stroke="#d4a843" strokeWidth="1.5">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
            </svg>
            <span />
          </div>

          <p>
            D'Orca was born from one simple feeling — the kind you get when you take a sip of something and it takes you straight back home. Back to childhood. Back to those afternoons, those tastes, those moments that no fancy drink has ever been able to replace.
          </p>
          <p>
            We are not chasing trends. We are bringing back what was always yours — <strong>desi swad, dil se yaad.</strong> Made with real ingredients, real flavours, and real love for everything that is beautifully, proudly desi.
          </p>
          <p>
            Two drinks. Two memories. One brand that believes the best flavours are the ones that feel like coming home.
          </p>
        </div>
      </div>
    </section>
  );
}
