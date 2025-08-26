import { useEffect, useState } from "react"
import { PokemonComponent } from "./currentdata"
import "./mare.css"


const Myapp = () => {
  const [pokemon, setpokemon] = useState([])
  const [loading, setloading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState("")
  const API = "https://pokeapi.co/api/v2/pokemon?limit=124"
  const Pokemon = async () => {
    try {
      const data = await fetch(API)
      const mydata = await data.json();
      const detailedPokemon = mydata.results.map(async (currentdata) => {
        const data = await fetch(currentdata.url);
        const mydata = await data.json();
        return mydata

      })

      const detailedData = await Promise.all(detailedPokemon)
      setpokemon(detailedData)
      setloading(false)
      console.log(detailedPokemon);
    }
    catch (error) {

      console.log(error);
      setError(error)
      setloading(false)


    }
  }

  useEffect(() => {
    Pokemon()

  }, []);

  // THIS IS THE PART OF SEARCHING

  const searching = pokemon.filter((currdata) => {
    return currdata.name.toLowerCase().includes(search.toLowerCase())

  })


  if (loading) {
    return (<>
      <h1>loading..</h1>
    </>)
  }

  if (error) {
    return (<>
      <h1>{error.message}</h1>
    </>)
  }




  return (<>
    <section className="main">
      <header>
        <h1>
          let's Fetch the Pokemon
        </h1>
      </header>



      <div className="search">
        <input type="text" placeholder="Search here" value={search}
          onChange={(e) => setSearch(e.target.value)} />
      </div>
      <ul className="card">
        {
          searching.map((currentdata) => {
            return <PokemonComponent key={currentdata.id} PokemonData={currentdata} />
          })
        }


      </ul>

    </section>
  </>)

}
export default Myapp