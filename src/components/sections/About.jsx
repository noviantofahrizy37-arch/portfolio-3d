import Reveal from '../ui/Reveal';
import { stats } from '../../data';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section} id="about">
      <Reveal>
        <div className={styles.num}>01 — About</div>
        <div className={styles.sep} />
      </Reveal>

      <div className={styles.grid}>
        <div className={styles.textCol}>
          <Reveal delay={0.05}>
            <h2 className={styles.title}>
              SHAPING<br />THE WEB
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              Developer based in <strong>Indonesia</strong>, building interfaces that blur the line
              between digital and tactile. Focused on <strong>web applications</strong> with depth,
              motion, and purpose.
            </p>
            <p>
              From backend architecture to pixel-level front-end polish — precision at every layer
              of the stack.
            </p>
          </Reveal>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 * i}>
              <div className={styles.statItem}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
