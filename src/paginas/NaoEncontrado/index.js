import { Link } from 'react-router-dom';
import styles from './NaoEncontrado.module.css';


function NaoEncontrado() {
    return (
        <div className={styles.NaoEncontrado}>
            <h1>404</h1>
            <img 
                src="/assets/fotoNaoEncontrado.png" 
                alt="Página não encontrada" 
                className={styles.img404} 
            />
            <h2>Página não encontrada!</h2>
        </div>
    );
}

export default NaoEncontrado;