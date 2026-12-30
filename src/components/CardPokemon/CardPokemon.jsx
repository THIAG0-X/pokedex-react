import styles from './CardPokemon.module.css'

function CardPokemon({name, id, typePokemon, src}) {

    return (
        <div className={styles.card}>
            <img className={styles.imagem} src={src} alt={name}/>
            <p className={styles.nome}>{name}</p>
            <p>#{id}</p>
            <p className={styles.tipo}>{typePokemon}</p>
        </div>
    )
}

export default CardPokemon