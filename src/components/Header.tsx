import styles from "./Header.module.css";

export function Header() {
  return (
    <div class={styles.headerContainer}>
      <h1 class={styles.headerText}>Pokédex</h1>
    </div>
  );
}
