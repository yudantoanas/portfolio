import { ThemeToggle } from "./components/ThemeToggle";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <ThemeToggle />
      <main
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Hero />

        <Skills />
        <Experience />
        <Projects />
      </main>
      <Footer />
    </>
  );
}

export default App;
