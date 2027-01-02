import styles from "./Footer.module.css";

export const Footer = () => (
  <footer class={styles.footer}>
    <p style={{ "padding-bottom": "0.2rem" }}>
      © 2020{" "}
      <a class={styles.footerLink} href="https://github.com/srflp">
        Filip Sauer
      </a>
    </p>
    <p>
      Created using{" "}
      <a class={styles.footerLink} href="https://pokeapi.co/">
        PokéApi
      </a>{" "}
      and{" "}
      <a class={styles.footerLink} href="https://www.solidjs.com/">
        Solid
      </a>
    </p>
  </footer>
);
