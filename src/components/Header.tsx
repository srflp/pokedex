import styles from "./Header.module.css";

export function Header() {
  return (
    <header class={styles.headerContainer}>
      <h1 class={styles.headerText}>Pokédex</h1>
    </header>
  );
}
