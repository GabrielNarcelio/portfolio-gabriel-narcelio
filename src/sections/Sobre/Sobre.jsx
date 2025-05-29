import styles from "./SobreStyles.module.css";

function Sobre() {
  return (
    <section id="sobre" className={styles.container}>
      <h1 className={styles.title}>
        <span className={styles.titleAccent}>&lt;</span> 
        Sobre Mim 
        <span className={styles.titleAccent}>/&gt;</span>
      </h1>
      
      <div className={styles.content}>
        <div className={styles.bioContainer}>
          <div className={styles.bio}>
            <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas pela UNIUBE, com paixão por desenvolver soluções tecnológicas criativas e impactantes. Especializo-me em desenvolvimento front-end moderno, com foco em React, JavaScript e ecossistema web, buscando constantemente expandir meu conhecimento em arquiteturas escaláveis e UX performático.
            </p>
            <p>
                        Minha trajetória inclui:
            <br />✅ Desenvolvimento de aplicações web responsivas com layouts adaptáveis
            <br />✅ Integração com APIs RESTful e manipulação de dados dinâmicos
            <br />✅ Criação de interfaces interativas com foco em experiência do usuário
            <br />✅ Controle de versão (Git/GitHub) e trabalho em equipe com metodologias ágeis
                        </p>
                        <p>
                        Minha mentalidade:
                        Acredito no poder transformador da programação para resolver problemas reais. Mantenho-me atualizado com as últimas tendências do setor, combinando rigor técnico com criatividade na solução de desafios. Estou pronto para contribuir com projetos inovadores que unam código limpo e impacto social.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;