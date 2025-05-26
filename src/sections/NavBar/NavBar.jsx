
import styles from './NavBarStyles.module.css';

const NavBar = () => {
  const handleScroll = (event, sectionId) => {
    event.preventDefault();
    const section = document.querySelector(sectionId);
    if (section) {
      const offset = section.offsetTop - (window.innerHeight - section.offsetHeight) / 2;
      window.scrollTo({
        top: offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className={styles.navbar}>
      <nav>
        <ul className={styles.navList}>
          <li>
            <a href="#hero" onClick={(e) => handleScroll(e, '#hero')}>
              Início
            </a>
          </li>
          <li>
            <a href="#projects" onClick={(e) => handleScroll(e, '#projects')}>
              Projetos
            </a>
          </li>
          <li>
            <a href="#skills" onClick={(e) => handleScroll(e, '#skills')}>
              Habilidades
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => handleScroll(e, '#contact')}>
              Contato
            </a>
          </li>
          <li>
            <a href="#sobre" onClick={(e) => handleScroll(e, '#sobre')}>
              Sobre
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;