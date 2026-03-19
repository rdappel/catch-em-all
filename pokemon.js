
const getRandomPokemon = async () => {
    const randomNumber = Math.floor(Math.random() * 807) + 1
    const url = `https://pokeapi.co/api/v2/pokemon/${randomNumber}`

    const response = await fetch(url)
    const json = await response.json()

    const { name, id, height, weight } = json
    return { name, id, height, weight }
}

const getOriginalPokemonNames = async () => {
    const url = 'https://pokeapi.co/api/v2/pokemon?limit=151'
    
    const response = await fetch(url)
    const json = await response.json()
    
    return json.results
}

module.exports = { getRandomPokemon, getOriginalPokemonNames }