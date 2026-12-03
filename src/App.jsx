import useScrollSpy from "./hooks/useScrollSpy";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./css/App.css";

function App() {
  const activeSection = useScrollSpy();

  return (
    <LanguageProvider>
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Products />
        {/* <Menu />
        <Gallery /> */}
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}

export default App;
