import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-primary text-primary-foreground shadow-lg' : 'bg-transparent text-primary'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-serif text-2xl font-bold tracking-tight cursor-pointer" onClick={() => scrollTo('hero')}>
          Hartwood & Co.
        </div>
        <nav className="hidden md:flex gap-8 font-sans text-sm font-medium tracking-widest uppercase">
          <button onClick={() => scrollTo('transformations')} className="hover:text-accent transition-colors">Transformations</button>
          <button onClick={() => scrollTo('services')} className="hover:text-accent transition-colors">Services</button>
          <button onClick={() => scrollTo('story')} className="hover:text-accent transition-colors">Story</button>
          <button onClick={() => scrollTo('reviews')} className="hover:text-accent transition-colors">Reviews</button>
        </nav>
        <button 
          onClick={() => scrollTo('contact')}
          className={`px-6 py-3 font-sans text-sm font-bold tracking-widest uppercase transition-colors ${scrolled ? 'bg-accent text-primary hover:bg-white' : 'bg-primary text-primary-foreground hover:bg-accent hover:text-primary'}`}
        >
          Consultation
        </button>
      </div>
    </motion.header>
  );
}
