import { AsyncContent } from "../../components/AsyncContent";
import { BrightSection, FlexCentered } from "../../components/BaseComponents";
import { Loader } from "../../components/Loader";
import { PageNav } from "./PageNav/PageNav";
import { PokemonGrid } from "./PokemonGrid";
import type { PokemonListItem } from "../../api/pokemon";
import { useListSearch } from "../useListSearch";

interface Props {
  filteredPokemons: PokemonListItem[];
  perPage: number;
}

export const PokemonBrowser = (props: Props) => {
  const [search] = useListSearch();
  let browser: HTMLElement | undefined;
  const totalPages = () => Math.ceil(props.filteredPokemons.length / props.perPage) || 1;

  return (
    <BrightSection as="main" ref={(el) => (browser = el)} style={{ padding: "0.5rem" }}>
      <AsyncContent
        on={search.types}
        fallback={
          <FlexCentered>
            <Loader style={{ height: "4rem" }} />
          </FlexCentered>
        }
      >
        <PageNav totalPages={totalPages()} />
        <PokemonGrid filteredPokemons={props.filteredPokemons} perPage={props.perPage} />
        <PageNav totalPages={totalPages()} onPageChange={() => browser?.scrollIntoView()} />
      </AsyncContent>
    </BrightSection>
  );
};
