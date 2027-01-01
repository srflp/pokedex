import { headerContainer, headerText } from "./Header.css";

export function Header() {
  return (
    <div class={headerContainer}>
      <h1 class={headerText}>Pokédex</h1>
    </div>
  );
}
