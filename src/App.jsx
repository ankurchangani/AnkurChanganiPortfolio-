import React, { Suspense, lazy } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { Footer } from "@/layout/Footer";

const About = lazy(() =>
  import("@/sections/About").then((m) => ({ default: m.About }))
);
const Skills = lazy(() =>
  import("@/sections/Skills").then((m) => ({ default: m.Skills }))
);
const Projects = lazy(() =>
  import("@/sections/Projects").then((m) => ({ default: m.Projects }))
);
const Contact = lazy(() =>
  import("@/sections/Contact").then((m) => ({ default: m.Contact }))
);

function App() {
  return (
    <ThemeProvider>
      <Preloader />
      <div className="min-h-screen overflow-x-clip bg-site-surface text-foreground">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<div className="min-h-[20vh]" />}>
            <About />
            <Skills />
            <Projects />
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
