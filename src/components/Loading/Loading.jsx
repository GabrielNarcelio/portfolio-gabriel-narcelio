
import styles from './LoadingStyles.module.css';

const Loading = () => {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}>
        <div className={styles.spinnerInner}></div>
      </div>
      <p>Carregando...</p>
    </div>
  );
};

export default Loading;
