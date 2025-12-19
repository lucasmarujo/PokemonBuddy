export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

// Type effectiveness chart
export const typeWeaknesses: Record<string, string[]> = {
  normal: ["fighting"],
  fire: ["water", "ground", "rock"],
  water: ["electric", "grass"],
  electric: ["ground"],
  grass: ["fire", "ice", "poison", "flying", "bug"],
  ice: ["fire", "fighting", "rock", "steel"],
  fighting: ["flying", "psychic", "fairy"],
  poison: ["ground", "psychic"],
  ground: ["water", "grass", "ice"],
  flying: ["electric", "ice", "rock"],
  psychic: ["bug", "ghost", "dark"],
  bug: ["fire", "flying", "rock"],
  rock: ["water", "grass", "fighting", "ground", "steel"],
  ghost: ["ghost", "dark"],
  dragon: ["ice", "dragon", "fairy"],
  dark: ["fighting", "bug", "fairy"],
  steel: ["fire", "fighting", "ground"],
  fairy: ["poison", "steel"],
};

// Strong Pokemon for each type
export const typeCounters: Record<string, string[]> = {
  normal: ["machamp", "lucario", "conkeldurr"],
  fire: ["gyarados", "swampert", "tyranitar"],
  water: ["raichu", "venusaur", "electivire"],
  electric: ["garchomp", "excadrill", "rhyperior"],
  grass: ["charizard", "arcanine", "infernape"],
  ice: ["blaziken", "infernape", "heatran"],
  fighting: ["alakazam", "togekiss", "gardevoir"],
  poison: ["alakazam", "espeon", "metagross"],
  ground: ["gyarados", "ferrothorn", "lapras"],
  flying: ["raikou", "mamoswine", "tyranitar"],
  psychic: ["tyranitar", "gengar", "hydreigon"],
  bug: ["charizard", "talonflame", "aerodactyl"],
  rock: ["swampert", "ferrothorn", "lucario"],
  ghost: ["tyranitar", "hydreigon", "absol"],
  dragon: ["gardevoir", "togekiss", "weavile"],
  dark: ["machamp", "heracross", "togekiss"],
  steel: ["infernape", "heatran", "excadrill"],
  fairy: ["metagross", "gengar", "nidoking"],
};

export async function fetchPokemonList(): Promise<PokemonListItem[]> {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1302");
  const data = await response.json();
  return data.results;
}

export async function fetchPokemon(name: string): Promise<Pokemon> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
  if (!response.ok) {
    throw new Error("Pokemon not found");
  }
  return response.json();
}

export function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    normal: "bg-pokemon-normal",
    fire: "bg-pokemon-fire",
    water: "bg-pokemon-water",
    electric: "bg-pokemon-electric",
    grass: "bg-pokemon-grass",
    ice: "bg-pokemon-ice",
    fighting: "bg-pokemon-fighting",
    poison: "bg-pokemon-poison",
    ground: "bg-pokemon-ground",
    flying: "bg-pokemon-flying",
    psychic: "bg-pokemon-psychic",
    bug: "bg-pokemon-bug",
    rock: "bg-pokemon-rock",
    ghost: "bg-pokemon-ghost",
    dragon: "bg-pokemon-dragon",
    dark: "bg-pokemon-dark",
    steel: "bg-pokemon-steel",
    fairy: "bg-pokemon-fairy",
  };
  return colors[type] || "bg-muted";
}
