import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className={styles.hero}>
      <motion.div
        className={styles.tag}
        custom={0}
        initial="hidden"
        animate="visible"
        variants={variants}
      >
        Fullstack Developer — Indonesia
      </motion.div>

      <h1 className={styles.title}>
        {['CRAFTING', 'DIGITAL', 'EXPERIENCES'].map((word, i) => (
          <motion.span
            key={word}
            className={i === 1 ? styles.stroke : ''}
            custom={i + 1}
            initial="hidden"
            animate="visible"
            variants={variants}
          >
            {word}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className={styles.sub}
        custom={4}
        initial="hidden"
        animate="visible"
        variants={variants}
      >
        Web applications engineered with precision.
        <br />
        Interfaces designed to move.
      </motion.p>

      <motion.div
        className={styles.scroll}
        custom={5}
        initial="hidden"
        animate="visible"
        variants={variants}
      >
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
