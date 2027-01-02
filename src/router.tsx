import { createRouter } from "@solidjs/router";
import { ListView } from "./ListView/ListView";
import { PokemonView } from "./PokemonView/PokemonView";

export const Router = createRouter({
  routes: [
    { path: "/", component: ListView },
    { path: "/pokemon/:pokemonName", component: PokemonView },
    { path: "*", component: () => <p>Not Found</p> },
  ],
});
