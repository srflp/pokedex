import { capitalize } from "../../common/helpers";
import styles from "./Tile.module.css";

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
  <a href={`/pokemon/${props.name}`} class={styles.tile}>
    <div class={styles.label}>{capitalize(props.name)}</div>
    <img
      class={[styles.gridImage, props.pokemonId < 722 && styles.pixelated]}
      src={props.imgSrc}
      alt={capitalize(props.name) + " - a pokemon"}
      onError={setDefaultImage}
      id={props.name}
    />
    <div class={styles.shadow} />
  </a>
);
