import styles from "./SobreStyles.module.css";

function Sobre() {
  const certificados = [
    {
      id: 1,
      titulo: "Desenvolvimento Web Full Stack",
      instituicao: "Nome da Instituição",
      ano: "2023",
    },
    {
      id: 2,
      titulo: "React JS Avançado",
      instituicao: "Nome da Instituição",
      ano: "2023",
    },
    // Adicione mais certificados conforme necessário
  ];

  return (
    <div className={styles.container} id="sobre">
      <h1>Sobre Mim</h1>
      
      <div className={styles.content}>
        <div className={styles.bioContainer}>
          <img 
            src="/caminho-para-sua-foto.jpg" 
            alt="Sua foto" 
            className={styles.profileImage}
          />
          <div className={styles.bio}>
            <h2>Olá, eu sou [Seu Nome]!</h2>
            <p>
              Sou um desenvolvedor web apaixonado por criar soluções inovadoras.
              Com experiência em React, JavaScript e outras tecnologias modernas,
              busco sempre aprender e evoluir na área de desenvolvimento.
            </p>
            <p>
              Tenho [X] anos de experiência em desenvolvimento web e já participei
              de diversos projetos desafiadores que me permitiram crescer
              profissionalmente.
            </p>
          </div>
        </div>

        <div className={styles.certificados}>
          <h2>Certificações</h2>
          <div className={styles.certificadosGrid}>
            {certificados.map((certificado) => (
              <div key={certificado.id} className={styles.certificadoCard}>
                <h3>{certificado.titulo}</h3>
                <p>{certificado.instituicao}</p>
                <span>{certificado.ano}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sobre;