import { type ChangeEvent, type FocusEvent, type KeyboardEvent, useRef, useState } from "react";
import { clsx } from "clsx";
import { Route } from "../../../routes";
import { pageNumberInput } from "./PageNumberInput.css";

interface Props {
  className?: string;
  totalPages: number;
}

const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
  e.target.select();
};

export const PageNumberInput = ({ className, totalPages }: Props) => {
  const navigate = Route.useNavigate();
  const { page: currentPage } = Route.useSearch();
  const [inputValue, setInputValue] = useState(currentPage.toString());
  const [previousPage, setPreviousPage] = useState(currentPage);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset the input during render when the page changes elsewhere (nav buttons, browser history).
  if (currentPage !== previousPage) {
    setPreviousPage(currentPage);
    setInputValue(currentPage.toString());
  }

  const setPage = (next: number) => navigate({ search: (prev) => ({ ...prev, page: next }) });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/\D/, "");
    setInputValue(numericValue);
  };

  const updatePageNumber = () => {
    if (inputValue !== "") {
      const parsedPage = parseInt(inputValue.slice(-2));
      if (parsedPage < 1) {
        setPage(1);
        setInputValue(currentPage.toString());
      } else if (parsedPage > totalPages) {
        setPage(totalPages);
        setInputValue(currentPage.toString());
      } else {
        setPage(parsedPage);
      }
    } else {
      setInputValue(currentPage.toString());
    }
  };

  const handleEnter = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      updatePageNumber();
      inputRef.current?.blur();
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      className={clsx(pageNumberInput, className)}
      value={inputValue}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={updatePageNumber}
      onKeyDown={handleEnter}
    />
  );
};
