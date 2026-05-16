import { useRef, useEffect } from 'react';
import './styles/globals.css';

import Scene from './components/3d/Scene';
import Cursor from './components/ui/Cursor';
import ProgressBar from './components/ui/ProgressBar';
import Navbar from './components/ui/Navbar';
import Marquee from './components/ui/Marquee';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Work from './components/sections/Work';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';

function Noise() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 0, opacity: 0.035, pointerEvents: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    }} />
  );
}

export default function App() {
  const scrollProgress = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = total > 0 ? window.scrollY / total : 0;
    };
    const onMouse = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <>
      <Noise />
      <Cursor />
      <ProgressBar />
      <Scene scrollProgress={scrollProgress} mouse={mouse} />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
