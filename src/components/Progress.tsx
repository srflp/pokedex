import type { JSX } from "@solidjs/web";
import { assignInlineVars } from "@vanilla-extract/dynamic";
import { backgroundVar, colorVar, stat, statBar } from "./Progress.css";

interface Props {
  value: number;
  max: number;
  color: string;
  background?: string;
  style?: JSX.CSSProperties;
}

export const Progress = (props: Props) => (
  <div
    class={stat}
    style={{
      ...assignInlineVars({ [colorVar]: props.color, [backgroundVar]: props.background }),
      ...props.style,
    }}
  >
    <span class={statBar} style={{ width: (props.value / props.max) * 100 + "%" }}>
      {props.value}
    </span>
  </div>
);
