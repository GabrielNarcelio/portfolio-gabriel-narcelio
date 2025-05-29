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
              Sou estudante de Análise e Desenvolvimento de Sistemas pela UNIUBE,
              entusiasmado em construir soluções criativas e inovadoras. Atualmente 
              estou focado em aprofundar meus conhecimentos em React, JavaScript e 
              outras tecnologias modernas do desenvolvimento web, sempre buscando 
              expandir minhas habilidades técnicas.
            </p>
            <p>
              Durante minha jornada acadêmica, desenvolvi diversos projetos práticos 
              que incluem aplicações web responsivas, integrações com APIs REST, 
              interfaces interativas e sistemas completos. Tenho experiência com 
              versionamento de código, metodologias ágeis e estou sempre ansioso 
              para aplicar minhas habilidades em desafios reais do mercado.
            </p>
            <p>
              Minha paixão por tecnologia me motiva a estar sempre aprendendo e 
              me mantendo atualizado com as tendências do desenvolvimento. Acredito 
              que a programação é uma ferramenta poderosa para transformar ideias 
              em soluções tangíveis que impactam positivamente a vida das pessoas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;