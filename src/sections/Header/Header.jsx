import styles from "./HeaderStyles.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <nav>
        <ul>
          <li><a href="#hero">Início</a></li>
          <li><a href="#projects">Projetos</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;