import { footer, footerLink } from "./Footer.css";

export const Footer = () => (
  <footer class={footer}>
    <p style={{ "padding-bottom": "0.2rem" }}>
      © 2020{" "}
      <a class={footerLink} href="https://github.com/srflp">
        Filip Sauer
      </a>
    </p>
    <p>
      Created using{" "}
      <a class={footerLink} href="https://pokeapi.co/">
        PokéApi
      </a>{" "}
      and{" "}
      <a class={footerLink} href="https://www.solidjs.com/">
        Solid
      </a>
    </p>
  </footer>
);
