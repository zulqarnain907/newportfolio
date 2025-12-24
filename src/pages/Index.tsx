import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/section/Hero";
import { About } from "../components/section/About";
import { Skills } from "../components/section/Skills";
import { FeaturedProjects } from "../components/section/FeaturedProjects";
import { Contact } from "../components/section/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProjects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
