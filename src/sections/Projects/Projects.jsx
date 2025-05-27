import styles from "./ProjectsStyles.module.css";
import forecast from "../../assets/projects/forecast.jpg";
import reactSpaceX from "../../assets/projects/reactSpaceX.jpg";
import gymdeev from "../../assets/projects/inComing.jpg";
import ProjectCard from "../../common/ProjectCard";

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className={styles.title}>
        <span className={styles.titleAccent}>&lt;</span>
        Projetos
        <span className={styles.titleAccent}>/&gt;</span>
      </h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={forecast}
          link="https://react-tempozenjs.netlify.app/"
          h3="React Forecast"
          p="Aplicação web de previsão do tempo desenvolvida com React"
        />
        <ProjectCard
          src={reactSpaceX}
          link="https://starlaunch.netlify.app/"
          h3="Star Launch"
          p="Dashboard de lançamentos da SpaceX usando API REST"
        />
        
        <ProjectCard
          src={gymdeev}
          link="https://github.com/Ade-mir/company-landing-page-2"
          h3="GymDeev"
          p="Landing page responsiva para academia online"
        />
      </div>
    </section>
  );
}

export default Projects;
