import { useState, useEffect } from 'react'
import CardPokemon from './components/CardPokemon/CardPokemon'
import BarraPesquisa from './components/BarraPesquisa/BarraPesquisa'
import styles from './App.module.css'

const buscarDetalhe = async (item) => {
  const resposta = await fetch(item.url)
   if(!resposta.ok){
        throw new Error(`Erro HTTP: ${resposta.status}`)
    }

    return await resposta.json()
}


function App() {
  const [pokemons, setPokemons] = useState([])
  const [pesquisa, setPesquisa] = useState(null)
  const [encontrado, setEncontrado] = useState(true)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const buscarDados = async () => {
      try{
        const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50")

        if(!resposta.ok) {
          throw new Error(`Erro HTTP: ${resposta.status}`)
        }

        const dados = await resposta.json()

        const promessas = dados.results.map((item) => buscarDetalhe(item))
        const detalhes = await Promise.all(promessas)
        setPokemons(detalhes)

      } catch (erro) {
        console.log(`Falhou: ${erro.message}`)
      } finally {
        setCarregando(false)
      }
    }

    buscarDados()
  }, [])
  

  const pesquisarPokemon = async (value) => {
    setEncontrado(true)
    const valorRecebido = value.trim().toLowerCase()

    if(valorRecebido === ""){
        setPesquisa(null)
        return
    }

    try {
        const url = `https://pokeapi.co/api/v2/pokemon/${valorRecebido}`

        const resultadoUrl = await buscarDetalhe({url: url})
        setPesquisa([resultadoUrl])

    } catch (erro) {
      setEncontrado(false)
      console.log(`Falhou: ${erro.message}`)
    }
  }

  const lista = pesquisa === null ? pokemons : pesquisa

  return (
    <>
      <h1 className={styles.titulo}>Pokédex</h1>
      <BarraPesquisa
        pesquisarPokemon={pesquisarPokemon}
      />
      {carregando && <p className={styles.erro}>Carregando...</p>}
      {encontrado ?
        <section className={styles.grid}>
          {lista.map((pokemon) => (
          <CardPokemon
            key={pokemon.id}
            name={pokemon.name} id={pokemon.id}
            typePokemon={pokemon.types.map(t => t.type.name).join(" / ")}
            src={pokemon.sprites.other["official-artwork"].front_default }/>
        ))}
        </section> : <p className={styles.erro}>pokemon não encontrado</p>
      }
    </>
  )
}

export default App
