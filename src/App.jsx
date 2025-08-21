import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import "./App.css";
import Contactme from "./Components/Contactme";
import Skills from "./Components/Skills";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contactme />
      <Contact />
    </>
  );
}

export default App;
