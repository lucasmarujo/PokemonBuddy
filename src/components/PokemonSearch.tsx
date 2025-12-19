import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { PokemonListItem } from "@/lib/pokemonApi";

interface PokemonSearchProps {
  pokemonList: PokemonListItem[];
  onSelect: (name: string) => void;
  isLoading: boolean;
}

export function PokemonSearch({ pokemonList, onSelect, isLoading }: PokemonSearchProps) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredList = useMemo(() => {
    if (!search) return pokemonList;
    return pokemonList.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [pokemonList, search]);

  const handleSelect = (name: string) => {
    onSelect(name);
    setSearch("");
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-12 h-14 text-lg glass border-primary/20 focus:border-primary transition-all"
          disabled={isLoading}
        />
      </div>

      {isOpen && search && (
        <div className="absolute z-50 w-full mt-2 glass rounded-lg overflow-hidden shadow-lg animate-fade-in">
          <ScrollArea className="max-h-64">
            {filteredList.length > 0 ? (
              filteredList.map((pokemon) => (
                <button
                  key={pokemon.name}
                  onClick={() => handleSelect(pokemon.name)}
                  className="w-full px-4 py-3 text-left hover:bg-primary/10 transition-colors capitalize flex items-center gap-3"
                >
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
                      pokemon.url.split("/").filter(Boolean).pop()
                    }.png`}
                    alt={pokemon.name}
                    className="w-8 h-8"
                  />
                  <span className="font-medium">{pokemon.name}</span>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-muted-foreground">
                Nenhum Pokémon encontrado
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
