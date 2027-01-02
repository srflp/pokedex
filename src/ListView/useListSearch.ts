import { createMemo } from "solid-js";
import { useSearchParams } from "@solidjs/router";
import { isPokemonType, type PokemonType } from "../common/pokemonTypes";

export interface ListSearch {
  readonly q: string;
  readonly types: PokemonType[];
  readonly page: number;
}

type RawParam = string | string[] | undefined;

// Reads `?types=fire&types=water` and the older `?types=["fire","water"]`.
const parseTypes = (raw: RawParam): PokemonType[] => {
  const names: string[] = raw?.toString().match(/[a-z]+/g) ?? [];
  return names.filter(isPokemonType);
};

const parsePage = (raw: RawParam): number => {
  const page = Math.floor(Number(raw));
  return Number.isFinite(page) && page > 0 ? page : 1;
};

/** The list's filters and page, kept in the URL. */
export const useListSearch = () => {
  const [params, setParams] = useSearchParams();

  // Compared by content, so that other params changing doesn't refetch the types.
  const types = createMemo(() => parseTypes(params.types), {
    equals: (a, b) => a.join() === b.join(),
  });

  const search: ListSearch = {
    get q() {
      return params.q?.toString() ?? "";
    },
    get types() {
      return types();
    },
    get page() {
      return parsePage(params.page);
    },
  };

  /** Goes back to the first page unless `next` has one. Defaults are left out of the URL. */
  const setSearch = (next: Partial<ListSearch>, options?: { replace?: boolean }) =>
    setParams({ ...next, page: next.page === 1 ? undefined : next.page }, options);

  return [search, setSearch] as const;
};
