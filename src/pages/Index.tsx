import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Loader2, Zap, Heart } from "lucide-react";
import { fetchPokemonList, fetchPokemon } from "@/lib/pokemonApi";
import { PokemonSearch } from "@/components/PokemonSearch";
import { PokemonCard } from "@/components/PokemonCard";
import { WeaknessSection } from "@/components/WeaknessSection";
import { CounterPokemon } from "@/components/CounterPokemon";

const Index = () => {
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);

  const { data: pokemonList = [], isLoading: isLoadingList } = useQuery({
    queryKey: ["pokemonList"],
    queryFn: fetchPokemonList,
  });

  const { data: pokemon, isLoading: isLoadingPokemon } = useQuery({
    queryKey: ["pokemon", selectedPokemon],
    queryFn: () => fetchPokemon(selectedPokemon!),
    enabled: !!selectedPokemon,
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative container py-8 md:py-12">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Zap className="h-8 w-8 md:h-10 md:w-10 text-primary animate-pulse-glow" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gradient">
              Pokemon Stats
            </h1>
            <Zap className="h-8 w-8 md:h-10 md:w-10 text-primary animate-pulse-glow" />
          </div>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Selecione um Pokémon para descobrir suas fraquezas e os melhores counters
          </p>
        </header>

        {/* Search */}
        <div className="mb-10">
          <PokemonSearch
            pokemonList={pokemonList}
            onSelect={setSelectedPokemon}
            isLoading={isLoadingList}
          />
        </div>

        {/* Loading state */}
        {isLoadingPokemon && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        )}

        {/* Pokemon info */}
        {pokemon && !isLoadingPokemon && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:row-span-2">
              <PokemonCard pokemon={pokemon} />
            </div>
            <WeaknessSection pokemon={pokemon} />
            <CounterPokemon pokemon={pokemon} />
          </div>
        )}

        {/* Empty state */}
        {!selectedPokemon && !isLoadingPokemon && (
          <div className="text-center py-20">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-secondary/50 flex items-center justify-center">
              <img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
                alt="Pikachu"
                className="w-24 h-24 opacity-50"
              />
            </div>
            <p className="text-muted-foreground text-lg">
              Use a busca acima para começar
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="relative border-t border-border/50 mt-16">
        <div className="container py-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <Link
              to="/support"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Heart className="h-5 w-5 group-hover:animate-pulse" />
              Apoie o Criador
            </Link>
            <p className="text-sm text-muted-foreground">
              Feito com ❤️ para treinadores Pokémon
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
