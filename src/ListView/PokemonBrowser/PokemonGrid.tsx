import { For } from "solid-js";
import { Tile } from "./Tile";
import { Grid } from "../../components/BaseComponents";
import type { PokemonListItem } from "../../api/pokemon";

interface Props {
  filteredPokemons: PokemonListItem[];
  page: number;
  perPage: number;
}

export const PokemonGrid = (props: Props) => {
  const visiblePokemons = () =>
    props.filteredPokemons.slice(props.perPage * (props.page - 1), props.perPage * props.page);

  return (
    <Grid>
      <For each={visiblePokemons()}>
        {({ imgUrl, name, id }) => <Tile imgSrc={imgUrl} name={name} pokemonId={id} />}
      </For>
    </Grid>
  );
};
