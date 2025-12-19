import { useQuery } from "@tanstack/react-query";
import { Sword, Loader2 } from "lucide-react";
import { fetchPokemon, typeCounters, type Pokemon } from "@/lib/pokemonApi";
import { TypeBadge } from "./TypeBadge";

interface CounterPokemonProps {
  pokemon: Pokemon;
}

export function CounterPokemon({ pokemon }: CounterPokemonProps) {
  const types = pokemon.types.map((t) => t.type.name);
  
  // Get counter Pokemon names
  const counterNames = new Set<string>();
  types.forEach((type) => {
    typeCounters[type]?.forEach((counter) => counterNames.add(counter));
  });
  
  const counterArray = Array.from(counterNames).slice(0, 4);

  const { data: counters, isLoading } = useQuery({
    queryKey: ["counters", counterArray.join(",")],
    queryFn: async () => {
      const promises = counterArray.map((name) => fetchPokemon(name));
      return Promise.all(promises);
    },
    enabled: counterArray.length > 0,
  });

  return (
    <div className="glass rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center gap-2 mb-4">
        <Sword className="h-5 w-5 text-primary" />
        <h3 className="text-xl font-bold">Melhores Counters</h3>
      </div>
      
      <p className="text-muted-foreground text-sm mb-4">
        Pokémon recomendados para vencer {pokemon.name}:
      </p>

      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {counters?.map((counter) => (
            <div
              key={counter.id}
              className="bg-secondary/50 rounded-xl p-3 flex items-center gap-3 hover:bg-secondary/80 transition-colors"
            >
              <img
                src={counter.sprites.front_default}
                alt={counter.name}
                className="w-12 h-12"
              />
              <div>
                <p className="font-semibold capitalize text-sm">{counter.name}</p>
                <div className="flex gap-1 mt-1">
                  {counter.types.map(({ type }) => (
                    <TypeBadge key={type.name} type={type.name} size="sm" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
