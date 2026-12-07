import { MotionConfig } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Experience from "./components/Experience";
import Work from "./components/Work";
import About from "./components/About";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    // reducedMotion="user" turns off transform animations for people who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Work />
        <About />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
