import type { Pokemon } from "@/lib/pokemonApi";
import { TypeBadge } from "./TypeBadge";

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const imageUrl =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="glass rounded-2xl p-6 md:p-8 animate-slide-up glow-primary">
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-accent/20 rounded-full blur-3xl" />
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="relative w-48 h-48 md:w-64 md:h-64 object-contain animate-float drop-shadow-2xl"
          />
        </div>

        <div className="mt-4 text-center">
          <span className="text-muted-foreground text-sm font-medium">
            #{String(pokemon.id).padStart(3, "0")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold capitalize mt-1 text-gradient">
            {pokemon.name}
          </h2>
        </div>

        <div className="flex gap-2 mt-4">
          {pokemon.types.map(({ type }) => (
            <TypeBadge key={type.name} type={type.name} size="lg" />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 w-full max-w-xs">
          {pokemon.stats.slice(0, 3).map((stat) => (
            <div key={stat.stat.name} className="text-center">
              <div className="text-2xl font-bold text-primary">
                {stat.base_stat}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                {stat.stat.name === "hp"
                  ? "HP"
                  : stat.stat.name === "attack"
                  ? "ATK"
                  : "DEF"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
