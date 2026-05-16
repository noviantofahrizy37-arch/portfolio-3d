import { useScrollProgress } from '../../hooks/useScrollProgress';
import styles from './ProgressBar.module.css';

export default function ProgressBar() {
  const { progress } = useScrollProgress();
  return (
    <div
      className={styles.bar}
      style={{ width: `${progress * 100}%` }}
    />
  );
}
