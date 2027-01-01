import { omit } from "solid-js";
import { Dynamic, type JSX } from "@solidjs/web";
import { brightSection, container, flex, flexCentered, grid } from "./BaseComponents.css";

type DivProps = JSX.HTMLAttributes<HTMLDivElement>;

export const Container = (props: DivProps) => (
  <div {...omit(props, "class")} class={[container, props.class]} />
);

export const Grid = (props: DivProps) => (
  <div {...omit(props, "class")} class={[grid, props.class]} />
);

export const Flex = (props: DivProps) => (
  <div {...omit(props, "class")} class={[flex, props.class]} />
);

export const FlexCentered = (props: DivProps) => (
  <div {...omit(props, "class")} class={[flexCentered, props.class]} />
);

interface BrightSectionProps extends JSX.HTMLAttributes<HTMLElement> {
  as?: "section" | "main";
}

export const BrightSection = (props: BrightSectionProps) => (
  <Dynamic
    component={props.as ?? "section"}
    {...omit(props, "as", "class")}
    class={[brightSection, props.class]}
  />
);
