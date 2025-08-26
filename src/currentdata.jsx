
export const PokemonComponent = ({ PokemonData }) => {
    return (
        <div>

            <li className="pokemon-card">

                <figure>
                    <img className="myimg" src={PokemonData.sprites.other.dream_world.front_default} alt={PokemonData.name} />
                </figure>

                <h1 className="pokemon-name">{PokemonData.name}</h1>
                <h2 className="types">{PokemonData.types.map((currtype) => currtype.type.name).join(", ")}</h2>


                <div className="itms">
                    <div className="pokemon-info">
                        <span>Height : {PokemonData.height}</span>
                    </div>
                    <div className="pokemon-info">
                        <span>weight : {PokemonData.weight}</span>
                    </div>
                    <div className="pokemon-info">
                        <span>Speed : {PokemonData.stats[5].base_stat}</span>
                    </div>
                </div>

                <div className="itms2">
                    <div className="pokemon-info2">
                        <span>{PokemonData.base_experience}</span>
                        <h3>base_Experience</h3>
                    </div>
                    <div className="pokemon-info2">
                        <span>{PokemonData.stats[1].base_stat}</span>
                        <h3>base_stat</h3>
                    </div>
                    <div className="pokemon-info2">
                        <span className="ability">{PokemonData.abilities
                            .map((currdata) => currdata.ability.name)
                            .slice(0, 1)
                            .join(", ")}</span>
                        <h3>base_abality</h3>
                    </div>
                </div>

            </li>
        </div>
    )
}