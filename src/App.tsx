import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { FeaturedWork } from './components/FeaturedWork';
import { Quote } from './components/Quote';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="bg-black text-white selection:bg-blue-500 selection:text-white antialiased">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Quote />
      <Experience />
      <FeaturedWork />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;