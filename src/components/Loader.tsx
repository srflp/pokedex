import type { JSX } from "@solidjs/web";
import loader from "../common/loader.png";

export const Loader = (props: JSX.ImgHTMLAttributes<HTMLImageElement>) => (
  <img src={loader} alt="Loading..." {...props} />
);
