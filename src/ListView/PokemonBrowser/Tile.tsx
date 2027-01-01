import { capitalize } from "../../common/helpers";
import { gridImage, label, shadow, tile } from "./Tile.css";

interface TileProps {
  imgSrc: string;
  name: string;
  pokemonId: number;
}

const setDefaultImage = (e: { currentTarget: HTMLImageElement }) => {
  e.currentTarget.src =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
};

export const Tile = (props: TileProps) => (
  <a href={`/pokemon/${props.name}`} class={tile}>
    <div class={label}>{capitalize(props.name)}</div>
    <img
      class={gridImage({ pixelated: props.pokemonId < 722 })}
      src={props.imgSrc}
      alt={capitalize(props.name) + " - a pokemon"}
      onError={setDefaultImage}
      id={props.name}
    />
    <div class={shadow} />
  </a>
);
