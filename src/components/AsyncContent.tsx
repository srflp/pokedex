import { Errored, Loading, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { NotFoundError } from "../api/pokemon";
import { FlexCentered, Message } from "./BaseComponents";
import { Button } from "./Button";

interface Props {
  fallback: JSX.Element;
  children: JSX.Element;
  /**
   * When this changes and `children` need new data, `fallback` replaces them until it arrives.
   * Without it, the old content stays and the change, even of the URL, waits for the data.
   */
  on?: unknown;
}

/**
 * Shows `fallback` until the data read by `children` arrives, or a retry button if it fails.
 * Data that does not exist gets a message instead, as retrying would not help.
 */
export const AsyncContent = (props: Props) => (
  <Errored
    fallback={(error, reset) => (
      <Show
        when={error() instanceof NotFoundError}
        fallback={
          <FlexCentered role="alert">
            <Button onClick={reset}>could not load data, try again</Button>
          </FlexCentered>
        }
      >
        <Message>not found</Message>
      </Show>
    )}
  >
    <Loading fallback={props.fallback} on={props.on}>
      {props.children}
    </Loading>
  </Errored>
);
