
import Header from "./components/Header";
import Home from "./pages/Home";
import Club from "./pages/Club";
import Centros from "./pages/Centros";
import WhatsAppButton from "./components/WhatsAppButton";
import Footer from "./components/Footer";

function App() {
  const path =
    window.location.pathname.replace(/\/+$/, "") || "/";

  const isHome = path === "/";

  let page;

  switch (path) {
    case "/":
      page = <Home />;
      break;

    case "/club":
      page = <Club />;
      break;

    case "/centros":
      page = <Centros />;
      break;

    default:
      page = (
        <main style={{ padding: "100px 24px" }}>
          <h1>Página no encontrada</h1>
          <p>Esta página todavía no está disponible.</p>
          <a href="/">Volver al inicio</a>
        </main>
      );
  }

  return (
    <>
      <Header home={isHome} />
      {page}
      <WhatsAppButton />
      <Footer />
    </>
  );
}

export default App;
