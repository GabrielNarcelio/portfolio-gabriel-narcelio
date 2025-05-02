
import styles from './NavBarStyles.module.css';

const NavBar = () => {
  return (
    <header className={styles.navbar}>
      <nav>
        <ul className={styles.navList}>
          <li><a href="#hero">Início</a></li>
          <li><a href="#projects">Projetos</a></li>
          <li><a href="#skills">Habilidades</a></li>
          <li><a href="#contact">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;