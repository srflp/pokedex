import { For } from "solid-js";
import { capitalize } from "../common/helpers";
import { typeColorVars } from "../common/pokemonTypeColors";
import { POKEMON_TYPES, type PokemonType } from "../common/pokemonTypes";
import { BrightSection } from "../components/BaseComponents";
import styles from "./TypeFilter.module.css";
import { useListSearch } from "./useListSearch";

export const TypeFilter = () => {
  const [search, setSearch] = useListSearch();

  const toggleType = (type: PokemonType) => {
    const { types } = search;
    setSearch({
      types: types.includes(type) ? types.filter((t) => t !== type) : [...types, type],
    });
  };

  return (
    <BrightSection>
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
        <For each={POKEMON_TYPES}>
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
    </BrightSection>
  );
};
