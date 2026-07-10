import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import TechnicalExpertise from "./sections/TechnicalExpertise";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Credentials from "./sections/Credentials";
import Contact from "./sections/Contact";

import Footer from "./components/Footer";

import { useEffect, useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import { AnimatePresence } from "framer-motion";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const timer = setTimeout(() => {
          setLoading(false);
      }, 2200);

      return () => clearTimeout(timer);
  }, []);


  return (
      <div
          className="
              relative
              min-h-screen
              overflow-x-hidden
              bg-zinc-950
              text-white
          "
      >

      <AnimatePresence>
          {loading && <LoadingScreen />}
      </AnimatePresence>
          {/* top glow */}

          <div
              className="
                  pointer-events-none
                  fixed
                  left-[-10rem]
                  top-[-10rem]
                  h-[30rem]
                  w-[30rem]
                  rounded-full
                  bg-emerald-500/10
                  blur-[140px]
              "

              style={{
                  backgroundImage: `
                      linear-gradient(to right, white 1px, transparent 1px),
                      linear-gradient(to bottom, white 1px, transparent 1px)
                  `,
                  backgroundSize: "80px 80px",
              }}
          />

          {/* bottom glow */}

          <div
              className="
                  pointer-events-none
                  fixed
                  right-[-10rem]
                  bottom-[-10rem]
                  h-[30rem]
                  w-[30rem]
                  rounded-full
                  bg-sky-500/10
                  blur-[140px]
              "
          />

          <Navbar />

          <Hero />
          <About />
          <TechnicalExpertise />
          <Projects />
          <Credentials />
          <Contact />
          <Footer />
      </div>
  );
}

export default App;