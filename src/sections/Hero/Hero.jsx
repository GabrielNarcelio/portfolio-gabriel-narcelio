import styles from "./HeroStyles.module.css";
import heroImg from "../../assets/Profille.jpg";
import sun from "../../assets/sun.svg";
import moon from "../../assets/moon.svg";
import twitterLight from "../../assets/twitter-light.svg";
import twitterDark from "../../assets/twitter-dark.svg";
import githubLight from "../../assets/github-light.svg";
import githubDark from "../../assets/github-dark.svg";
import linkedinLight from "../../assets/linkedin-light.svg";
import linkedinDark from "../../assets/linkedin-dark.svg";
import { useTheme } from "../../common/ThemeContext";

function Hero() {
  const { theme, toggleTheme } = useTheme();

  const themeIcon = theme === "light" ? sun : moon;
  const twitterIcon = theme === "light" ? twitterLight : twitterDark;
  const githubIcon = theme === "light" ? githubLight : githubDark;
  const linkedinIcon = theme === "light" ? linkedinLight : linkedinDark;

  return (
    <section id="hero" className={styles.container}>
      <div className={styles.colorModeContainer}>
        <img
          src={heroImg}
          className={styles.hero}
          alt="Foto de perfil"
        />
        <img
          className={styles.colorMode}
          src={themeIcon}
          alt="Color mode icon"
          onClick={toggleTheme}
        />
      </div>
      <div className={styles.info}>
        <h1>
          <span style={{ color: "#39FF14" }}>{"<"} Gabriel </span>

          <span className="tags" style={{ color: "#8257E5" }}>
            {" "}
            Narcelio {"/>"}
          </span>
        </h1>
        <h2>QA Engineer | Analista de Qualidade de Software</h2>
        <span>
          <a
            href="https://x.com/GNarcelioR?t=B2vayCiCHarmFBsTubjBSQ&s=08 "
            target="_blank"
          >
            <img src={twitterIcon} alt="Twitter icon" />
          </a>
          <a href="https://github.com/GabrielNarcelio" target="_blank">
            <img src={githubIcon} alt="Github icon" />
          </a>
          <a
            href="https://www.linkedin.com/in/gabrielnarcelio/"
            target="_blank"
          >
            <img src={linkedinIcon} alt="Linkedin icon" />
          </a>
        </span>
        <p className={styles.description}>
          Estudante de Análise e Desenvolvimento de Sistemas,
          em transição para QA. Meu background em front-end
          me dá visão privilegiada do comportamento real das
          aplicações — sei onde os bugs se escondem.
        </p>
        <a 
          href="https://flowcv.com/resume/7usqhntchq"
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Baixar currículo em PDF"
        >
          <button className="hover"> Baixar Currículo</button>
        </a>
      </div>
    </section>
  );
}

export default Hero;
