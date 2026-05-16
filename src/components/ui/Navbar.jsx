import { motion } from 'framer-motion';
import { navLinks } from '../../data';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <motion.nav
      className={styles.nav}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className={styles.logo}>NP.DEV</div>
      <ul className={styles.links}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={`${styles.link} interactive`}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
