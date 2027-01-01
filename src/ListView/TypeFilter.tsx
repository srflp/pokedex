import { createMemo, For, latest } from "solid-js";
import { assignInlineVars } from "@vanilla-extract/dynamic";
import { capitalize } from "../common/helpers";
import { DEFAULT_TYPE_COLOR, pokemonTypeColors } from "../common/pokemonTypeColors";
import { type PokemonType } from "../common/pokemonTypes";
import { AsyncContent } from "../components/AsyncContent";
import { FlexCentered, BrightSection } from "../components/BaseComponents";
import { Loader } from "../components/Loader";
import { fetchPokemonTypes } from "../api/pokemon";
import { buttonContainer, filterButton, filterColorVar, filterTitle } from "./TypeFilter.css";
import { useListSearch } from "./useListSearch";

export const TypeFilter = () => {
  const [search, setSearch] = useListSearch();
  const pokemonTypes = createMemo(() => fetchPokemonTypes());

  // The URL changes once the filtered list is ready; the buttons should react right away.
  const selectedTypes = () => latest(() => search.types);

  const toggleType = (type: PokemonType) => {
    const selected = selectedTypes();
    setSearch({
      types: selected.includes(type) ? selected.filter((t) => t !== type) : [...selected, type],
    });
  };

  return (
    <BrightSection>
      <AsyncContent
        fallback={
          <>
            <h2 class={filterTitle}>loading type filter</h2>
            <FlexCentered>
              <Loader style={{ height: "4rem" }} />
            </FlexCentered>
          </>
        }
      >
        <h2 class={filterTitle}>filter by type</h2>
        <div class={buttonContainer}>
          <button
            class={filterButton({ selected: selectedTypes().length === 0 })}
            style={assignInlineVars({ [filterColorVar]: DEFAULT_TYPE_COLOR })}
            onClick={() => setSearch({ types: [] })}
          >
            All
          </button>
          <For each={pokemonTypes()}>
            {(type) => (
              <button
                value={type}
                class={filterButton({ selected: selectedTypes().includes(type) })}
                style={assignInlineVars({ [filterColorVar]: pokemonTypeColors[type] })}
                onClick={() => toggleType(type)}
              >
                {capitalize(type)}
              </button>
            )}
          </For>
        </div>
      </AsyncContent>
    </BrightSection>
  );
};
