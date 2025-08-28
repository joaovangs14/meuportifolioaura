import styles from './Contato.module.css';

function Contato() {

    const handleSubmit = (event) => {
        event.preventDefault(); 
        alert("Sua mensagem foi enviada com sucesso! AURA ♾️");
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.titulo}>Fale Comigo suas dúvidas rs</h1>
            <form className={styles.formulario} onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Seu nome que exalará aura" 
                    className={styles.input} 
                    required
                />
                <input 
                    type="email" 
                    placeholder="Seu email para se concetar com a aura" 
                    className={styles.input} 
                    required
                />
                <textarea 
                    placeholder="Deixe sua mensagem exalando aura" 
                    className={styles.textarea}
                    required
                ></textarea>
                <button type="submit" className={styles.botao}>
                    Envie AURA+1000
                </button>
                <button 
                    type="button" 
                    className={styles.botaoReturn} 
                    onClick={() => alert("Voltando com menos aura😢")}
                >
                    Volte AURA-1000
                </button>
            </form>
        </div>
    );
}

export default Contato;