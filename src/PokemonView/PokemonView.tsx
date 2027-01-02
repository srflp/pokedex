import { createEffect, createMemo, For } from "solid-js";
import { useLocation, useNavigate, useParams } from "@solidjs/router";
import { fetchPokemonDetail } from "../api/pokemon";
import { capitalize } from "../common/helpers";
import { AsyncContent } from "../components/AsyncContent";
import { BrightSection, Flex, FlexCentered } from "../components/BaseComponents";
import { Button } from "../components/Button";
import { Loader } from "../components/Loader";
import { DEFAULT_TYPE_COLOR, pokemonTypeColors, typeColorVars } from "../common/pokemonTypeColors";
import { Stat } from "./Stat";
import styles from "./PokemonView.module.css";

export const PokemonView = () => {
  const params = useParams<{ pokemonName: string }>();
  const location = useLocation<{ fromList: boolean }>();
  const navigate = useNavigate();
  const pokemon = createMemo(() => fetchPokemonDetail(params.pokemonName));

  const statColor = () => {
    const [mainType] = pokemon().types;
    return mainType ? pokemonTypeColors[mainType] : DEFAULT_TYPE_COLOR;
  };

  // Going back in history keeps the list's filters and scroll position, but after opening
  // the page from a direct link it would leave the app.
  const goBack = () => (location.state?.fromList ? navigate(-1) : navigate("/"));

  createEffect(
    () => params.pokemonName,
    (name) => {
      const previousTitle = document.title;
      document.title = capitalize(name) + " - Pokédex";
      return () => {
        document.title = previousTitle;
      };
    },
  );

  return (
    <BrightSection>
      <Flex class={styles.backRow}>
        <Button onClick={goBack}>&lt; back</Button>
      </Flex>
      <Flex class={styles.mainColumn}>
        <AsyncContent
          fallback={
            <FlexCentered class={styles.loading}>
              <Loader style={{ height: "4rem" }} />
            </FlexCentered>
          }
        >
          <h1 class={styles.pageTitle}>{capitalize(pokemon().name)}</h1>
          <img
            class={styles.spriteImage}
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon().id}.png`}
            alt={pokemon().name}
            width={96}
            height={96}
          />
          <Flex>
            <For each={pokemon().types}>
              {(type) => (
                <div class={styles.typeBadge} style={typeColorVars(type)}>
                  {capitalize(type)}
                </div>
              )}
            </For>
          </Flex>
          <div class={styles.statsContainer}>
            <For each={pokemon().stats}>
              {(stat) => <Stat stat={stat} max={pokemon().maxStatValue} color={statColor()} />}
            </For>
          </div>
          <div>
            <p class={styles.heightText}>
              Height: <span aria-hidden="true">↕️</span> {pokemon().height}
            </p>
          </div>
        </AsyncContent>
      </Flex>
    </BrightSection>
  );
};
