import { Link } from "react-router-dom";
import styles from "./Projetos.module.css";

function Projetos() {
  const listaProjetos = [
    {
      id: 1,
      titulo: "Quinto Período",
      img: "./assets/printSite1.png",
      descricao: "Um site completo sobre curiosidades de basquete.",
    },
    {
      id: 2,
      titulo: "Sportswear",
      img: "./assets/printSite2.png",
      descricao: "Plataforma de e-commerce de roupas esportivas feita em HTML.",
    },
    {
      id: 3,
      titulo: "Temporizador dos memes",
      img: "./assets/printSite3Bom.png",
      descricao: "Temporizador limpo e funcional feito com JS, HTML e CSS(com memes no meio).",
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Meus Projetos</h1>
      <div className={styles.grid}>
        {listaProjetos.map((projeto) => (
          <div key={projeto.id} className={styles.card}>
            <img src={projeto.img} alt={projeto.titulo} className={styles.img} />
            <h2 className={styles.nome}>{projeto.titulo}</h2>
            <p className={styles.descricao}>{projeto.descricao}</p>
            <Link to={`/projetos/${projeto.id}`}>
              <button className={styles.botao}>Ver Projeto</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projetos;
