import styles from "./ProjectsStyles.module.css";
import forecast from "../../assets/projects/forecast.jpg";
import reactSpaceX from "../../assets/projects/reactSpaceX.jpg";
import qaPlan from "../../assets/projects/inComing.jpg";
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
          p="Aplicação web de previsão do tempo em React. Elaborei casos de teste para os fluxos principais: busca por cidade, exibição de dados da API e responsividade mobile."
        />
        <ProjectCard
          src={reactSpaceX}
          link="https://starlaunch.netlify.app/"
          h3="Star Launch"
          p="Aplicação web desenvolvida em React com consumo de API externa. Documentei os critérios de aceite e cenários de teste para validação dos dados retornados pela API."
        />
        
        <ProjectCard
          src={qaPlan}
          link="https://github.com/GabrielNarcelio/qa-test-plan-react-forecast"
          h3="QA Test Plan — React Forecast"
          p="Plano de testes completo para o React Forecast: casos de teste funcionais, relatório de bugs com severidade e scripts automatizados com Cypress."
        />
      </div>
    </section>
  );
}

export default Projects;
