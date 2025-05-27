import { useEffect } from 'react';
import './App.css';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';
import Hero from './sections/Hero/Hero';
import NavBar from './sections/NavBar/NavBar';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import Sobre from './sections/Sobre/Sobre';


function App() {
  useEffect(() => {
    // Limpa o cache quando o componente é montado
    if ('caches' in window) {
      caches.keys().then((names) => {
        names.forEach((name) => {
          caches.delete(name);
        });
      });
    }

    // Limpa o localStorage exceto tema
    Object.keys(localStorage).forEach((key) => {
      if (key !== 'theme') {
        localStorage.removeItem(key);
      }
    });

    return () => {
      // Limpa listeners e recursos ao desmontar
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Otimiza o scroll
  const handleScroll = () => {
    requestAnimationFrame(() => {
      const scrolled = window.scrollY;
      document.body.style.setProperty('--scroll', scrolled);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  return (
    <>
      <NavBar />
      <Hero />
      <Projects />
      <Skills />
      <Sobre />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
