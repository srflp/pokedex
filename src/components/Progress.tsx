import type { JSX } from "@solidjs/web";
import styles from "./Progress.module.css";

interface Props {
  value: number;
  max: number;
  color: string;
  background?: string;
  style?: JSX.CSSProperties;
}

export const Progress = (props: Props) => (
  <div
    class={styles.stat}
    style={{
      "--progress-color": props.color,
      "--progress-background": props.background,
      ...props.style,
    }}
  >
    <span class={styles.statBar} style={{ width: (props.value / props.max) * 100 + "%" }}>
      {props.value}
    </span>
  </div>
);
