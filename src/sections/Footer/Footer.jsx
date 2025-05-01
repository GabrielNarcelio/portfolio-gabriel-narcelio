import styles from "./FooterStyles.module.css";

function Footer() {
  return (
    <section id="footer" className={styles.container}>
      <p>
        &copy; 2025 Gabriel Narcelio. <br />
        Todos os diretos reservados.
      </p>
    </section>
  );
}

export default Footer;
