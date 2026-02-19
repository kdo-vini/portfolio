import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsGallery from './components/ProjectsGallery';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-base-900 text-text-primary">
      <Navbar />
      <main>
        <Hero />
        <ProjectsGallery />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
