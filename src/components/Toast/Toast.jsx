
import { useState, useEffect } from 'react';
import styles from './ToastStyles.module.css';

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`${styles.toast} ${styles[type]} ${!isVisible ? styles.fadeOut : ''}`}>
      <span>{message}</span>
      <button onClick={() => setIsVisible(false)} className={styles.closeBtn}>
        ×
      </button>
    </div>
  );
};

export default Toast;
