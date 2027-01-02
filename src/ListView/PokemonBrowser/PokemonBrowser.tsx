import { Show } from "solid-js";
import { AsyncContent } from "../../components/AsyncContent";
import { BrightSection, FlexCentered, Message } from "../../components/BaseComponents";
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
  // The URL can have a page past the last one.
  const page = () => Math.min(search.page, totalPages());

  return (
    <BrightSection ref={(el) => (browser = el)} style={{ padding: "0.5rem" }}>
      <AsyncContent
        on={search.types}
        fallback={
          // As tall as the screen, so that the footer does not jump when the grid appears.
          <FlexCentered style={{ "min-height": "100vh" }}>
            <Loader style={{ height: "4rem" }} />
          </FlexCentered>
        }
      >
        <Show
          when={props.filteredPokemons.length > 0}
          fallback={<Message>no pokémon found</Message>}
        >
          <PageNav label="pages, top" page={page()} totalPages={totalPages()} />
          <PokemonGrid
            filteredPokemons={props.filteredPokemons}
            page={page()}
            perPage={props.perPage}
          />
          <PageNav
            label="pages, bottom"
            page={page()}
            totalPages={totalPages()}
            onPageChange={() => browser?.scrollIntoView()}
          />
        </Show>
      </AsyncContent>
    </BrightSection>
  );
};
