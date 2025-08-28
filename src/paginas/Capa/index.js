import styles from './Capa.module.css';
import React from 'react';

function Capa() {
    return (
        <div className={styles.capa}>
        <h1 className={styles.titulo}>Portfólio do João!</h1>
        <p className={styles.descricao}>
            Aqui você encontrará uma variedade de conteúdos interessantes e úteis, 
            viajando pelos botões e os links na barra de navegação.
        </p>
        <img className={styles.imagem} src="./assets/tremdoodio.png" alt="Imagem de Capa" />
        </div>
    );
}
export default Capa;