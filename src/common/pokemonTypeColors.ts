import type { PokemonType } from "./pokemonTypes";

const DARK_TEXT = "#33272a";

export const DEFAULT_TYPE_COLOR = "#b4b4b4";

export const pokemonTypeColors: Record<PokemonType, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

/** Types whose color is dark enough for white text (a contrast of at least 4.5:1). */
const typesWithWhiteText = new Set<PokemonType>(["fighting", "poison", "ghost", "dragon", "dark"]);

/** CSS variables with the type's color, and a color for text on it. Without a type, the default. */
export const typeColorVars = (type?: PokemonType) => ({
  "--type-color": type ? pokemonTypeColors[type] : DEFAULT_TYPE_COLOR,
  "--type-text-color": type && typesWithWhiteText.has(type) ? "white" : DARK_TEXT,
});
