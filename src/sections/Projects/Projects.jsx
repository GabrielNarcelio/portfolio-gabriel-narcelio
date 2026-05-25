import styles from "./ProjectsStyles.module.css";
import forecast from "../../assets/projects/forecast.jpg";
import reactSpaceX from "../../assets/projects/reactSpaceX.jpg";
import qaPlan from "../../assets/projects/QA Plan.png";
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
        <div className={styles.projectCard}>
          <ProjectCard
            src={forecast}
            link="https://react-tempozenjs.netlify.app/"
            h3="ClimaZen Forecast"
            p="Aplicação web de previsão do tempo em React, pensada para consultas rápidas por cidade, exibição clara dos dados da API e experiência responsiva."
          />
        </div>

        <div className={styles.projectCard}>
          <ProjectCard
            src={reactSpaceX}
            link="https://starlaunch.netlify.app/"
            h3="Star Launch Mission Control"
            p="Aplicação web em React com consumo de API externa, combinando uma navegação limpa com uma apresentação visual mais imersiva."
          />
        </div>

        <div className={styles.projectCard}>
          <ProjectCard
            src={qaPlan}
            link="https://github.com/GabrielNarcelio/qa-test-plan-react-forecast"
            h3="QA Test Plan"
            p="Plano de QA completo com cenários funcionais, relatório de bugs e automação com Cypress para validar o projeto."
          />
        </div>
      </div>
    </section>
  );
}

export default Projects;
