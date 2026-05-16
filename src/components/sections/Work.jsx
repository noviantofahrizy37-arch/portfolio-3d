import { motion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { projects } from '../../data';
import styles from './Work.module.css';

export default function Work() {
  return (
    <section className={styles.section} id="work">
      <Reveal>
        <div className={styles.num}>02 — Selected Work</div>
        <div className={styles.sep} />
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={styles.title}>RECENT<br />PROJECTS</h2>
      </Reveal>

      <div className={styles.list}>
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08}>
            <motion.div
              className={`${styles.item} interactive`}
              whileHover={{ x: 16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <span className={styles.idx}>{project.id}</span>
              <div className={styles.info}>
                <div className={styles.projectTitle}>{project.title}</div>
                <div className={styles.desc}>{project.description}</div>
                <div className={styles.tags}>
                  {project.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
              <div className={styles.right}>
                <span className={styles.year}>{project.year}</span>
                <span className={styles.arrow}>→</span>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
