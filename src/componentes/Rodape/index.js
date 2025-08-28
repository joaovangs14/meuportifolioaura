import styles from './Rodape.module.css';
import React from 'react';

function Rodape(){
    return(
        <footer className={styles.rodape}>
            <p className={styles.rodapeP}>Desenvolvido por João Antonio.
            Produzido com React - 2025 - Todos os direitos reservados.
            </p>
        </footer>
    )
}
export default Rodape;