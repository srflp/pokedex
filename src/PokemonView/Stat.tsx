import { Progress } from "../components/Progress";
import type { PokemonStat } from "../api/pokemon";

interface Props {
  stat: PokemonStat;
  max: number;
  color: string;
}

export const Stat = (props: Props) => (
  <>
    <p style={{ "margin-bottom": "0.3rem" }}>
      {props.stat.name}
      <span style={{ display: "block", float: "right" }}>
        {props.stat.value} <span aria-hidden="true">{props.stat.emoji}</span>
      </span>
    </p>
    <Progress
      value={props.stat.value}
      max={props.max}
      color={props.color}
      background="#faeee7"
      style={{ "margin-bottom": "1rem" }}
    />
  </>
);
