import type { PokeAPI } from "../common/pokeApiTypings";
import { isPokemonType, type PokemonType } from "../common/pokemonTypes";

// Results are kept for the whole session. Once loaded, they are returned without a promise, so
// going back to the list renders it at once and the scroll position can be restored.
// Failed requests are dropped, so they can be retried.
const cached = <Args extends unknown[], T>(load: (...args: Args) => Promise<T>) => {
  const results = new Map<string, T | Promise<T>>();
  return (...args: Args): T | Promise<T> => {
    const key = args.toString();
    const existing = results.get(key);
    if (existing !== undefined) return existing;
    const promise = load(...args);
    results.set(key, promise);
    promise.then(
      (result) => results.set(key, result),
      () => results.delete(key),
    );
    return promise;
  };
};

/** The requested resource does not exist, so retrying would not help. */
export class NotFoundError extends Error {}

const fetchJson = async <T>(path: string): Promise<T> => {
  const res = await fetch(`https://pokeapi.co/api/v2/${path}`);
  if (res.status === 404) throw new NotFoundError(`PokéAPI has no ${path}`);
  if (!res.ok) throw new Error(`PokéAPI responded with ${res.status} for ${path}`);
  return res.json();
};

export interface PokemonListItem {
  id: number;
  name: string;
  url: string;
  imgUrl: string;
}

const parsePokemon = ({ name, url }: PokeAPI.NamedAPIResource): PokemonListItem => {
  const id = parseInt(url.split("/").slice(-2)[0] ?? "0");
  return {
    id,
    name,
    url,
    imgUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
  };
};

const fetchResources = async (path: string): Promise<PokeAPI.NamedAPIResource[]> =>
  (await fetchJson<{ results: PokeAPI.NamedAPIResource[] }>(path)).results;

export const fetchPokemonList = cached(async () =>
  (await fetchResources("pokemon/?limit=807")).map(parsePokemon),
);

export const fetchPokemonTypes = cached(async () =>
  (await fetchResources("type")).map((t) => t.name).filter(isPokemonType),
);

const fetchPokemonNamesByType = cached(async (type: PokemonType) => {
  const json = await fetchJson<PokeAPI.Type>(`type/${type}`);
  return json.pokemon.map((p) => p.pokemon.name);
});

/** Names of the pokemons that have at least one of the types. */
export const fetchPokemonNamesByTypes = cached(async (types: PokemonType[]) => {
  const names = await Promise.all(types.map((type) => fetchPokemonNamesByType(type)));
  return new Set(names.flat());
});

export interface PokemonStat {
  id: string;
  emoji: string;
  name: string;
  value: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  types: PokemonType[];
  stats: PokemonStat[];
  maxStatValue: number;
  height: string;
}

const statNameToEmoji: { [key: string]: string } = {
  speed: "  💨",
  "special-defense": "✨🛡️",
  "special-attack": "✨🗡️",
  defense: "  🛡️",
  attack: "  🗡️",
  hp: "  ❤️",
};

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const parsePokemonDetail = (pokemon: PokeAPI.Pokemon): PokemonDetail => ({
  id: pokemon.id,
  name: pokemon.name,
  types: pokemon.types
    .toSorted((a, b) => a.slot - b.slot)
    .map((typeObj) => typeObj.type.name)
    .filter(isPokemonType),
  stats: pokemon.stats.map((statObj) => ({
    id: statObj.stat.name,
    emoji: statNameToEmoji[statObj.stat.name] ?? "",
    name: statObj.stat.name
      .split("-")
      .map((name) => (name === "hp" ? "HP" : capitalize(name)))
      .join(" "),
    value: statObj.base_stat,
  })),
  maxStatValue: pokemon.stats.reduce(
    (max, statObj) => (statObj.base_stat > max ? statObj.base_stat : max),
    0,
  ),
  height: (pokemon.height / 10).toString() + " m",
});

export const fetchPokemonDetail = cached(async (pokemonName: string): Promise<PokemonDetail> =>
  parsePokemonDetail(
    await fetchJson<PokeAPI.Pokemon>(`pokemon/${encodeURIComponent(pokemonName)}`),
  ),
);
