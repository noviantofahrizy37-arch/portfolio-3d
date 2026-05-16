import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { skills } from '../../data';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.header}>
        <Reveal>
          <div className={styles.num}>03 — Expertise</div>
          <div className={styles.sep} />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>WHAT I<br />BUILD WITH</h2>
        </Reveal>
      </div>

      <div className={styles.grid}>
        {skills.map((skill, i) => (
          <Reveal key={skill.name} delay={i * 0.07}>
            <motion.div
              className={`${styles.card} interactive`}
              whileHover={{ backgroundColor: '#1e1e22' }}
              transition={{ duration: 0.2 }}
            >
              <div className={styles.icon}>{skill.icon}</div>
              <div className={styles.name}>{skill.name}</div>
              <div className={styles.desc}>{skill.desc}</div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
