import { useParams, Link } from "react-router-dom";
import styles from "./ProjetoDetalhe.module.css";

function ProjetosDetalhe() {
  const { id } = useParams();

  const detalhes = {
    1: {
      titulo: "Quinto Período",
      descricao: "Esse projeto foi desenvolvido por mim mesmo durante aulas do SENAI, em busca de informar pessoas sobre o basquete e ajudar na divulgação do esporte no Brasil. É um site completo com informações, curiosidades e muito mais sobre o basquete. Feito com HTML, CSS e JavaScript por João Antonio(Eu). Alguns relatos de pessoas que utilizaram: Carlos Mendes – Jogador Amador: O site me ajudou muito a conhecer mais sobre as regras do basquete. Antes eu jogava só por diversão, mas agora consigo entender as jogadas e aplicar com meus amigos na quadra. Muito top! Rafael Souza - Técnico de Basquete Escolar: A plataforma foi essencial para ensinar meus alunos. Os artigos e explicações são simples e objetivos, e isso facilita muito para quem está começando no esporte. Além disso, a parte de curiosidades é super interessante e engajante. Recomendo para todos que querem aprender mais sobre basquete!",
      img: "/assets/jogadorUsando.png",
    },
    2: {
      titulo: "Sportswear",
      descricao: "Inspirado em um site de e-commerce de roupas esportivas, este projeto foi desenvolvido em HTML e CSS. Ele apresenta uma interface limpa e moderna, ideal para quem busca praticidade e estilo nas compras online. O site inclui seções para produtos, promoções e informações sobre a marca, com não só a venda de artigos esportivos, mas também a promoção de um estilo de vida saudável e ativo. É uma plataforma que visa atender às necessidades dos amantes do esporte, oferecendo uma experiência de compra agradável e eficiente. O site foi projetado para ser responsivo, garantindo que os usuários possam navegar facilmente em qualquer dispositivo, seja desktop ou móvel. A paleta de cores e o design foram escolhidos para refletir a energia e a dinâmica do mundo esportivo, tornando a experiência de compra ainda mais envolvente.",
      img: '/assets/printSite2.png',
    },
    3: {
      titulo: "Temporizador dos memes",
      descricao: "Plataforma de temporizar tempos de memes, feita com HTML, CSS e JavaScript. Este projeto é uma ferramenta divertida e funcional que permite aos usuários definir temporizadores personalizados para diferentes memes, tornando a experiência de compartilhamento de memes ainda mais interativa. O design é limpo e intuitivo, facilitando o uso por qualquer pessoa, independentemente do nível de habilidade técnica. O temporizador pode ser ajustado para diferentes durações, permitindo que os usuários criem momentos engraçados e únicos ao compartilhar memes com amigos e familiares. Além disso, o projeto inclui uma galeria de memes populares para inspirar os usuários a criar seus próprios temporizadores personalizados.",
      img: '/assets/printSite3.png',
    },
  };

  const projeto = detalhes[id];

  return (
    <div className={styles.detalhe}>
      <h1>{projeto?.titulo}</h1>
      <p>{projeto?.descricao}</p>
      {projeto?.img && <img src={projeto.img} alt={projeto.titulo} />}
      <Link to="/projetos">
        <button className={styles.botao}>Voltar</button>
      </Link>
    </div>
  );
}

export default ProjetosDetalhe;
