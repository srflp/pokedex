import { capitalize } from "../../common/helpers";
import styles from "./Tile.module.css";

interface TileProps {
  imgSrc: string;
  name: string;
  pokemonId: number;
}

const DEFAULT_IMAGE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";

const setDefaultImage = ({ currentTarget: img }: { currentTarget: HTMLImageElement }) => {
  // Setting the same src again would retry forever when the default image fails too.
  if (img.src !== DEFAULT_IMAGE) img.src = DEFAULT_IMAGE;
};

// Tells the detail view that going back in history leads to the list.
const LINK_STATE = JSON.stringify({ fromList: true });

export const Tile = (props: TileProps) => (
  <a href={`/pokemon/${props.name}`} state={LINK_STATE} class={styles.tile}>
    <div class={styles.label}>{capitalize(props.name)}</div>
    <img
      class={[styles.gridImage, props.pokemonId < 722 && styles.pixelated]}
      src={props.imgSrc}
      alt={capitalize(props.name) + " - a pokemon"}
      width={96}
      height={96}
      onError={setDefaultImage}
      id={props.name}
    />
    <div class={styles.shadow} />
  </a>
);
