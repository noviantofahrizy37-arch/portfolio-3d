import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <Reveal>
        <div className={styles.eyebrow}>Available for projects</div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={styles.big}>
          LET&apos;S<br />
          <span className={styles.outline}>WORK</span>
          <br />
          TOGETHER
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <motion.a
          href="mailto:nopan@dev.id"
          className={`${styles.btn} interactive`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className={styles.btnText}>Get in touch →</span>
          <span className={styles.btnBg} />
        </motion.a>
      </Reveal>

      <footer className={styles.footer}>
        <div className={styles.footerCopy}>© 2025 NP.DEV — Sidoarjo, Indonesia</div>
        <div className={styles.footerLinks}>
          {['GitHub', 'LinkedIn', 'Twitter'].map((s) => (
            <a key={s} href="#" className={`${styles.footerLink} interactive`}>{s}</a>
          ))}
        </div>
      </footer>
    </section>
  );
}
