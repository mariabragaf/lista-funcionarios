import styles from './CardFuncionario.module.css';

function CardFuncionario({ nome, cargo, dataAdmissao, foto }) {
    return (
        <div className={styles.card}>
            <img src={foto} alt={nome} className={styles.foto} />
            <div className={styles.info}>
                <h2 className={styles.nome}>{nome}</h2>
                <p className={styles.cargo}>{cargo}</p>
                <p className={styles.dataAdmissao}>Admitido em: {dataAdmissao}</p>
            </div>
        </div>
    );
}

export default CardFuncionario;