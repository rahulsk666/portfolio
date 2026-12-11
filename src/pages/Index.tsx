import { Suspense, lazy } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";

const Projects = lazy(() => import("../components/Projects"));
const Skills = lazy(() => import("../components/Skills"));
const About = lazy(() => import("../components/About"));
const Contact = lazy(() => import("../components/Contact"));
const Footer = lazy(() => import("../components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <Projects />
          <Skills />
          <About />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
