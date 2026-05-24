import styles from "./SkillsStyles.module.css";

import SkillList from "../../common/SkillList";
import htmlIcon from "../../assets/icons-skills/html-icon.png";
import cssIcon from "../../assets/icons-skills/css3.png";
import jsIcon from "../../assets/icons-skills/js.png";
import gitIcon from "../../assets/icons-skills/git.png";
import reactIcon from "../../assets/icons-skills/react.png";

import npmIcon from "../../assets/icons-skills/npm.png";
import pythonIcon from "../../assets/icons-skills/python.png";

function Skills() {
  return (
    <section id="skills" className={styles.container}>
      <h1 className="sectionTitle" style={{ color: "#39FF14" }}>
        Skills
      </h1>
      <div className={styles.group}>
        <h2 className={styles.groupTitle}>Desenvolvimento</h2>
        <div className={styles.skillList}>
          <SkillList src={htmlIcon} skill="HTML" />
          <SkillList src={cssIcon} skill="CSS" />
          <SkillList src={jsIcon} skill="JavaScript" />
          <SkillList src={gitIcon} skill="Git" />
          <SkillList src={reactIcon} skill="React" />
          <SkillList src={pythonIcon} skill="Python" />
          <SkillList src={npmIcon} skill="NPM" />
        </div>
      </div>
      <hr />
      <div className={styles.group}>
        <h2 className={styles.groupTitle}>QA & Testes</h2>
        <div className={styles.skillList}>
          <SkillList badge="🧪" badgeBg="#39FF14" skill="Cypress" />
          <SkillList badge="P" badgeBg="#ff6c37" badgeColor="#fff" skill="Postman" />
          <SkillList badge="📋" badgeBg="#8257E5" badgeColor="#fff" skill="BDD/Gherkin" />
          <SkillList badge="✅" badgeBg="#39FF14" skill="Casos de Teste" />
          <SkillList badge="🔍" badgeBg="#0987f2" badgeColor="#fff" skill="Testes Manuais" />
          <SkillList badge="🔗" badgeBg="#222" badgeColor="#fff" skill="Testes de API" />
        </div>
      </div>
      <hr />
    </section>
  );
}

export default Skills;
