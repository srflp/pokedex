import { BrightSection } from "../components/BaseComponents";
import styles from "./Search.module.css";
import { useListSearch } from "./useListSearch";

export const Search = () => {
  const [search, setSearch] = useListSearch();

  const handleInput = (input: HTMLInputElement) => {
    const value = input.value.toLowerCase();
    if (input.value !== value) input.value = value;
    setSearch({ q: value }, { replace: true });
  };

  return (
    <BrightSection>
      <input
        class={styles.searchInput}
        type="search"
        aria-label="search"
        placeholder=" 🔍 search"
        value={search.q}
        onFocus={(e) => (e.currentTarget.placeholder = " 🔍      ")}
        onBlur={(e) => (e.currentTarget.placeholder = " 🔍 search")}
        onInput={(e) => handleInput(e.currentTarget)}
      />
    </BrightSection>
  );
};
