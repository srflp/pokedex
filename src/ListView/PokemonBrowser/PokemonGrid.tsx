import { For } from "solid-js";
import { Tile } from "./Tile";
import { Grid } from "../../components/BaseComponents";
import type { PokemonListItem } from "../../api/pokemon";
import { useListSearch } from "../useListSearch";

interface Props {
  filteredPokemons: PokemonListItem[];
  perPage: number;
}

export const PokemonGrid = (props: Props) => {
  const [search] = useListSearch();

  const visiblePokemons = () =>
    props.filteredPokemons.slice(props.perPage * (search.page - 1), props.perPage * search.page);

  return (
    <Grid>
      <For each={visiblePokemons()}>
        {({ imgUrl, name, id }) => <Tile imgSrc={imgUrl} name={name} pokemonId={id} />}
      </For>
    </Grid>
  );
};
