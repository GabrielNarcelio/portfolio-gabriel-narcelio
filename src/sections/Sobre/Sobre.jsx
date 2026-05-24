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
              Sou estudante de Análise e Desenvolvimento de Sistemas
              pela UNIUBE, em transição para Qualidade de Software (QA).
              Minha experiência com desenvolvimento front-end — React,
              JavaScript e APIs RESTful — me dá base técnica para
              entender o comportamento das aplicações por dentro e
              identificar falhas com mais precisão do que alguém
              sem background técnico.
            </p>
            <p>
              Minha trajetória inclui:
              <br />✅ Análise de requisitos e definição de critérios de aceite
              <br />✅ Criação de casos de teste para interfaces web e APIs REST
              <br />✅ Conhecimento do ciclo de desenvolvimento (Git, metodologias ágeis)
              <br />✅ Visão de UX aplicada à validação da experiência do usuário
              <br />✅ Entendimento de como o front-end consome APIs — facilita testes end-to-end
            </p>
            <p>
              Minha mentalidade:
              Acredito que qualidade não é uma etapa —
              é uma mentalidade que permeia todo o ciclo de desenvolvimento.
              Estou buscando minha primeira oportunidade em QA para contribuir
              com times que levam a sério a entrega de software confiável e
              sem regressões.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;