import { createEffect, createMemo, For } from "solid-js";
import { useParams } from "@solidjs/router";
import { assignInlineVars } from "@vanilla-extract/dynamic";
import { fetchPokemonDetail } from "../api/pokemon";
import { capitalize } from "../common/helpers";
import { AsyncContent } from "../components/AsyncContent";
import { BrightSection, Flex } from "../components/BaseComponents";
import { Button } from "../components/Button";
import { Loader } from "../components/Loader";
import { DEFAULT_TYPE_COLOR, pokemonTypeColors } from "../common/pokemonTypeColors";
import { Stat } from "./Stat";
import {
  backRow,
  heightText,
  mainColumn,
  pageTitle,
  spriteImage,
  statsContainer,
  typeBadge,
  typeColorVar,
} from "./PokemonView.css";

export const PokemonView = () => {
  const params = useParams<{ pokemonName: string }>();
  const pokemon = createMemo(() => fetchPokemonDetail(params.pokemonName));

  const statColor = () => {
    const [mainType] = pokemon().types;
    return mainType ? pokemonTypeColors[mainType] : DEFAULT_TYPE_COLOR;
  };

  createEffect(
    () => params.pokemonName,
    (name) => {
      document.title = capitalize(name) + " - Pokédex";
    },
  );

  return (
    <BrightSection>
      <Flex class={backRow}>
        <Button onClick={() => window.history.back()}>&lt; back</Button>
      </Flex>
      <Flex class={mainColumn}>
        <AsyncContent fallback={<Loader style={{ "max-height": "4rem" }} />}>
          <h1 class={pageTitle}>{capitalize(pokemon().name)}</h1>
          <img
            class={spriteImage}
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon().id}.png`}
            alt={pokemon().name}
          />
          <Flex>
            <For each={pokemon().types}>
              {(type) => (
                <div
                  class={typeBadge}
                  style={assignInlineVars({ [typeColorVar]: pokemonTypeColors[type] })}
                >
                  {capitalize(type)}
                </div>
              )}
            </For>
          </Flex>
          <div class={statsContainer}>
            <For each={pokemon().stats}>
              {(stat) => <Stat stat={stat} max={pokemon().maxStatValue} color={statColor()} />}
            </For>
          </div>
          <div>
            <p class={heightText}>
              Height: <span aria-hidden="true">↕️</span> {pokemon().height}
            </p>
          </div>
        </AsyncContent>
      </Flex>
    </BrightSection>
  );
};
