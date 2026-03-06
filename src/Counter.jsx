import { useState } from 'react';

function Counter() {

const [pokemons, setPokemons] = useState(["Pikachu"]);

  return (
    <div>
        <ul>
            {pokemons.map((pokemon, index) => (
                <li key={index}>{pokemon}</li>
            ))}
        </ul>
        <button onClick={() => setPokemons([...pokemons, 'Eevee'])}>Ajouter Eevee</button>
    </div>

  )
}


export default Counter;
