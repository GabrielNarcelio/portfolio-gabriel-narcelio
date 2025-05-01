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
      <div className={styles.skillList}>
        <SkillList src={htmlIcon} skill="HTML" />
        <SkillList src={cssIcon} skill="CSS" />
        <SkillList src={jsIcon} skill="JavaScript" />
        <SkillList src={gitIcon} skill="Git" />
      </div>
      <hr />
      <div className={styles.skillList}>
        <SkillList src={reactIcon} skill="React" />
        <SkillList src={pythonIcon} skill="Python" />
        <SkillList src={npmIcon} skill="NPM" />
      </div>
      <hr />
    </section>
  );
}

export default Skills;
