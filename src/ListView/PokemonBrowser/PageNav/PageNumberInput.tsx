import { createSignal } from "solid-js";
import { useListSearch } from "../../useListSearch";
import styles from "./PageNumberInput.module.css";

interface Props {
  page: number;
  totalPages: number;
}

export const PageNumberInput = (props: Props) => {
  const [, setSearch] = useListSearch();
  // Holds the typed text, and resets when the page changes elsewhere (buttons, browser history).
  const [inputValue, setInputValue] = createSignal(() => props.page.toString());

  const handleInput = (input: HTMLInputElement) => {
    const digits = input.value.replace(/\D/g, "");
    if (input.value !== digits) input.value = digits;
    setInputValue(digits);
  };

  const commitPage = () => {
    const typedPage = inputValue() === "" ? props.page : parseInt(inputValue().slice(-2));
    const page = Math.min(Math.max(typedPage, 1), props.totalPages);
    setInputValue(page.toString());
    if (page !== props.page) setSearch({ page });
  };

  return (
    <input
      type="text"
      class={styles.pageNumberInput}
      value={inputValue()}
      onInput={(e) => handleInput(e.currentTarget)}
      onFocus={(e) => e.currentTarget.select()}
      onBlur={commitPage}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
      }}
    />
  );
};
