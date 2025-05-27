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
              Sou um estudante de Analise e Desenvolvimento de Sistema atraves da UNIUBE,
              entusiasmado em construir 
              soluções criativas. Atualmente estou focado em aprender React, 
              JavaScript e outras tecnologias modernas, sempre buscando expandir 
              meus conhecimentos na área de desenvolvimento.
            </p>
            <p>
              Já desenvolvi diversos projetos práticos durante meus estudos, 
              incluindo aplicações web responsivas, integrações com APIs e
              interfaces interativas. Estou ansioso para aplicar minhas 
              habilidades em desafios do mundo real.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;