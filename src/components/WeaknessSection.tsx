import { AlertTriangle } from "lucide-react";
import { TypeBadge } from "./TypeBadge";
import type { Pokemon } from "@/lib/pokemonApi";
import { typeWeaknesses } from "@/lib/pokemonApi";

interface WeaknessSectionProps {
  pokemon: Pokemon;
}

export function WeaknessSection({ pokemon }: WeaknessSectionProps) {
  const types = pokemon.types.map((t) => t.type.name);
  
  // Get all weaknesses for the pokemon's types
  const allWeaknesses = new Set<string>();
  types.forEach((type) => {
    typeWeaknesses[type]?.forEach((weakness) => allWeaknesses.add(weakness));
  });

  const weaknessArray = Array.from(allWeaknesses);

  return (
    <div className="glass rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="h-5 w-5 text-destructive" />
        <h3 className="text-xl font-bold">Fraquezas</h3>
      </div>
      
      <p className="text-muted-foreground text-sm mb-4">
        Tipos que causam dano super efetivo:
      </p>

      <div className="flex flex-wrap gap-2">
        {weaknessArray.length > 0 ? (
          weaknessArray.map((weakness) => (
            <TypeBadge key={weakness} type={weakness} />
          ))
        ) : (
          <span className="text-muted-foreground">Nenhuma fraqueza conhecida</span>
        )}
      </div>
    </div>
  );
}
