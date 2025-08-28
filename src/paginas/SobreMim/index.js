import styles from './SobreMim.module.css';

function SobreMim() {
  return (
    <section className={styles.sobreContainer}>
      <div>
        <h1 className={styles.titulo}>Sobre Mim</h1>
        <p className={styles.paragrafo}>
          Sou desenvolvedor de software, apaixonado por tecnologia e sempre em busca de novos desafios. 
          Tenho experiência em diversas linguagens de programação e adoro aprender coisas novas. 
          Quando não estou codificando, você pode me encontrar lendo um bom livro ou explorando a natureza.
        </p>
        <p className={styles.paragrafo}>
          Sou um grande jogador de jogos online, um grande estudante de programação e um amante da natureza.
          Gosto de passar meu tempo livre jogando com amigos, aprendendo novas tecnologias e explorando trilhas e parques.
        </p>
        <p className={styles.paragrafo}>
          Gosto de praticar esportes ao ar livre, como futebol e basquete, e também sou fã de músicas.
          Acredito que a tecnologia pode transformar o mundo e estou sempre em busca de maneiras de contribuir para isso.
        </p>
        <p className={styles.paragrafo}>
          Música com toda certeza também é um dos meus hobbies favoritos.
          Gosto de escutar trap e rap, tanto brasileiros quanto estadunidenses, e também curto muito pagode.
        </p>
        <p className={styles.paragrafo}>
            Eu torço para o Palmeiras e assisto muito futebol, com certeza consumir coisas esportivas é meu  hobbie favorito
            (juntamente com jogar), e sou um grande fã do jogador Lionel Messi, sempre assitia as jogadas 
        </p>
        <p className={styles.paragrafo}>
          Estou sempre aberto a novas oportunidades e desafios, então sinta-se à vontade para entrar em contato comigo!
        </p>
      </div>

      <img
        className={styles.imgLateral}
        src="./assets/imgLateral.JPG"
        alt="Foto lateral"
      />

      <img 
       className={styles.imgLateral}
       src='./assets/imgLateral2.JPG'
       alt='fotolateral'
       />
       
    </section>
  );
}

export default SobreMim;