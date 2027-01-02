import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";
import styles from "./Button.module.css";

interface Props extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  hide?: boolean;
}

export const Button = (props: Props) => (
  <button
    {...omit(props, "hide")}
    class={[styles.button, props.hide && styles.hidden, props.class]}
  />
);
