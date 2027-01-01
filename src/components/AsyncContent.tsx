import { Errored, Loading } from "solid-js";
import type { JSX } from "@solidjs/web";
import { FlexCentered } from "./BaseComponents";
import { Button } from "./Button";

interface Props {
  fallback: JSX.Element;
  children: JSX.Element;
}

/** Shows `fallback` until the data read by `children` arrives, or a retry button if it fails. */
export const AsyncContent = (props: Props) => (
  <Errored
    fallback={(_error, reset) => (
      <FlexCentered role="alert">
        <Button onClick={reset}>could not load data, try again</Button>
      </FlexCentered>
    )}
  >
    <Loading fallback={props.fallback}>{props.children}</Loading>
  </Errored>
);
