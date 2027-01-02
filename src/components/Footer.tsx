import styles from "./Footer.module.css";

export const Footer = () => (
  <footer class={styles.footer}>
    <p style={{ "padding-bottom": "0.2rem" }}>
      © 2020–2027{" "}
      <a class={styles.footerLink} href="https://github.com/srflp">
        Filip Sauer
      </a>
    </p>
    <p>
      Created using{" "}
      <a class={styles.footerLink} href="https://pokeapi.co/">
        PokéAPI
      </a>{" "}
      and{" "}
      <a class={styles.footerLink} href="https://www.solidjs.com/">
        Solid
      </a>
    </p>
    <p class={styles.disclaimer}>
      Unofficial fan project, not affiliated with Nintendo, Game Freak or The Pokémon Company.
      Pokémon and Pokémon character names are trademarks of Nintendo.
    </p>
  </footer>
);
