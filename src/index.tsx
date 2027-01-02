// eslint-disable-next-line import/no-unassigned-import
import "./styles/global.css";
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
