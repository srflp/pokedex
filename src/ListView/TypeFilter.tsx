import { createMemo, For } from "solid-js";
import { capitalize } from "../common/helpers";
import { typeColorVars } from "../common/pokemonTypeColors";
import { type PokemonType } from "../common/pokemonTypes";
import { AsyncContent } from "../components/AsyncContent";
import { FlexCentered, BrightSection } from "../components/BaseComponents";
import { Loader } from "../components/Loader";
import { fetchPokemonTypes } from "../api/pokemon";
import styles from "./TypeFilter.module.css";
import { useListSearch } from "./useListSearch";

export const TypeFilter = () => {
  const [search, setSearch] = useListSearch();
  const pokemonTypes = createMemo(() => fetchPokemonTypes());

  const toggleType = (type: PokemonType) => {
    const { types } = search;
    setSearch({
      types: types.includes(type) ? types.filter((t) => t !== type) : [...types, type],
    });
  };

  return (
    <BrightSection>
      <AsyncContent
        fallback={
          <>
            <h2 class={styles.filterTitle}>loading type filter</h2>
            <FlexCentered>
              <Loader style={{ height: "4rem" }} />
            </FlexCentered>
          </>
        }
      >
        <h2 class={styles.filterTitle}>filter by type</h2>
        <div class={styles.buttonContainer}>
          <button
            class={[styles.filterButton, search.types.length === 0 && styles.selected]}
            style={typeColorVars()}
            aria-pressed={search.types.length === 0 ? "true" : "false"}
            onClick={() => setSearch({ types: [] })}
          >
            All
          </button>
          <For each={pokemonTypes()}>
            {(type) => (
              <button
                value={type}
                class={[styles.filterButton, search.types.includes(type) && styles.selected]}
                style={typeColorVars(type)}
                aria-pressed={search.types.includes(type) ? "true" : "false"}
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
