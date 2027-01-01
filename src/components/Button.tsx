import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";
import { button } from "./Button.css";

interface Props extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  hide?: boolean;
}

export const Button = (props: Props) => (
  <button {...omit(props, "hide", "class")} class={[button({ hide: props.hide }), props.class]} />
);
