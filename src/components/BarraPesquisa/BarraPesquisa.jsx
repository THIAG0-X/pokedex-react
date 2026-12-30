import { useState } from "react"
import styles from './BarraPesquisa.module.css'
function BarraPesquisa({pesquisarPokemon}) {
  const [resultadoPesquisa, setResultadoPesquisa] = useState("")

  return (
      <input
        className={styles.input}
        type="search"
        name="pesquisa"
        id="pesquisa"
        placeholder="Procurar Pokémon:"
        aria-label="procurar pokemon"
        value={resultadoPesquisa}
        onChange={(e) => {setResultadoPesquisa(e.target.value)}}
        onKeyDown={ (e) => {if (e.key === "Enter") {
            pesquisarPokemon(resultadoPesquisa)
          }}
          
        }
      />
  )
}

export default BarraPesquisa;
