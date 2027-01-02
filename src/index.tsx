/* eslint-disable import/no-unassigned-import */
import "@fontsource/vt323/latin-400.css";
import "@fontsource/baloo-paaji-2/latin-500.css";
import "./styles/global.css";
/* eslint-enable import/no-unassigned-import */
import { render } from "@solidjs/web";
import { Container } from "./components/BaseComponents";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Router } from "./router";

render(
  () => (
    <Router>
      {(props) => (
        <Container>
          <Header />
          <main>{props.children}</main>
          <Footer />
        </Container>
      )}
    </Router>
  ),
  document.getElementById("root")!,
);
