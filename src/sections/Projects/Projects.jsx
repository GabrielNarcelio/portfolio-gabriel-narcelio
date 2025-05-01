import styles from "./ProjectsStyles.module.css";
import forecast from "../../assets/projects/forecast.jpg";
import reactSpaceX from "../../assets/projects/reactSpaceX.jpg";
import gymdeev from "../../assets/projects/gymdeev.jpg";
//import taskok from "../../assets/projects/inComing.jpg";
import ProjectCard from "../../common/ProjectCard";

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle" style={{ color: "#8257E5" }}>
        Projetos
      </h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={forecast}
          link="https://react-tempozenjs.netlify.app/"
          h3="React Forecast"
          p="Previsão do Tempo"
        />
        <ProjectCard
          src={reactSpaceX}
          link="https://starlaunch.netlify.app/"
          h3="Star Launch"
          p="Lançamentos da SpaceX"
        />
        <ProjectCard
          src={gymdeev}
          link="https://github.com/Ade-mir/company-landing-page-2"
          h3="GymDeev"
          p="Academia Online"
        />
      </div>
    </section>
  );
}

export default Projects;
