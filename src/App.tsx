import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Experience } from "@/pages/Experience";
import { Publications } from "@/pages/Publications";
import { Projects } from "@/pages/Projects";
import { Technologies } from "@/pages/Technologies";
import { Contact } from "@/pages/Contact";

function App() {
  return (
    <div className="min-h-screen">
      <AmbientBackground />
      <Navbar />
      <main>
        <Home />
        <About />
        <Experience />
        <Publications />
        <Projects />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
