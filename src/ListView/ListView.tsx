import { createMemo } from "solid-js";
import { TypeFilter } from "./TypeFilter";
import { Search } from "./Search";
import { PokemonBrowser } from "./PokemonBrowser/PokemonBrowser";
import { useListSearch } from "./useListSearch";
import type { PokemonListItem } from "../api/pokemon";
import { fetchPokemonList, fetchPokemonNamesByTypes } from "../api/pokemon";

const PER_PAGE = 60;

const filterPokemons = (
  pokemons: PokemonListItem[],
  allowedNames: Set<string> | undefined,
  search: string,
): PokemonListItem[] => {
  let result = pokemons;
  if (allowedNames) {
    result = result.filter((p) => allowedNames.has(p.name));
  }
  if (search) {
    result = result
      .filter((p) => p.name.includes(search))
      .toSorted((a, b) => (a.name < b.name ? -1 : 1))
      .toSorted((a, b) => a.name.indexOf(search) - b.name.indexOf(search));
  }
  return result;
};

export const ListView = () => {
  const [search] = useListSearch();

  const pokemons = createMemo(() => fetchPokemonList());

  const allowedNames = createMemo(() =>
    search.types.length > 0 ? fetchPokemonNamesByTypes(search.types) : undefined,
  );

  const filteredPokemons = createMemo(() => filterPokemons(pokemons(), allowedNames(), search.q));

  return (
    <>
      <TypeFilter />
      <Search />
      <PokemonBrowser filteredPokemons={filteredPokemons()} perPage={PER_PAGE} />
    </>
  );
};
