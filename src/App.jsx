import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Activities from './components/Activities';
import Contact from './components/Contact';

export default function App() {
  const [motif, setMotif] = useState('bunga-pecah-lapan');
  const [cloth, setCloth] = useState('mulberry');

  useEffect(() => {
    document.documentElement.dataset.cloth = cloth;
  }, [cloth]);

  return (
    <>
      <Nav />
      <Hero motif={motif} onMotif={setMotif} cloth={cloth} onCloth={setCloth} />
      <main>
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Activities />
      </main>
      <Contact motif={motif} />
    </>
  );
}
