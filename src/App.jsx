import { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Education = lazy(() => import("./components/Education"));
const Hackathons = lazy(() => import("./components/Hackathons"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Certificates = lazy(() => import("./components/Certificates"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <div className="min-h-screen transition-colors duration-300 bg-[var(--bg-primary)]">
      <Navbar />
      <main className="relative">
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Experience />
          <Education />
          <Hackathons />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
