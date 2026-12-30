import { Helmet } from "react-helmet-async";
import Header from "./components/header/Header";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Aboutme from "./components/sections/Aboutme";
import Contactme from "./components/sections/Contactme";
import Footer from "./components/footer/Footer";
import DarkVeil from "./components/DarkVeil";

function App() {
  return (
    <>
      <Helmet>
        <title>Damian Laterza | Fullstack Developer</title>
      </Helmet>
      <Header />
      <div className="relative w-full h-dvh">
        <div className="absolute inset-0 z-0">
          <DarkVeil hueShift={20} speed={1.5} />
          <div className="absolute bottom-0 left-0 w-full h-48 md:h-96 bg-linear-to-t from-[#080808] to-transparent pointer-events-none" />
        </div>
        <main className="relative z-10 grid">
          <div className="grid grid-cols-12">
            <div className="col-span-12">
              <Hero />
              <Aboutme />
              <Projects />
              <Contactme />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
