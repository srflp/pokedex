import { omit } from "solid-js";
import { Dynamic, type JSX } from "@solidjs/web";
import styles from "./BaseComponents.module.css";

type DivProps = JSX.HTMLAttributes<HTMLDivElement>;

export const Container = (props: DivProps) => (
  <div {...props} class={[styles.container, props.class]} />
);

export const Grid = (props: DivProps) => <div {...props} class={[styles.grid, props.class]} />;

export const Flex = (props: DivProps) => <div {...props} class={[styles.flex, props.class]} />;

export const FlexCentered = (props: DivProps) => (
  <div {...props} class={[styles.flexCentered, props.class]} />
);

export const Message = (props: JSX.HTMLAttributes<HTMLOutputElement>) => (
  <output {...props} class={[styles.message, props.class]} />
);

interface BrightSectionProps extends JSX.HTMLAttributes<HTMLElement> {
  as?: "section" | "main";
}

export const BrightSection = (props: BrightSectionProps) => (
  <Dynamic
    component={props.as ?? "section"}
    {...omit(props, "as")}
    class={[styles.brightSection, props.class]}
  />
);
