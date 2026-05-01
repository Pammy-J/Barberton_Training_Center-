import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { BRAND } from '../constants';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Courses', href: '#courses' },
  { name: 'Firearm Training', href: '#firearms' },
  { name: 'About', href: '#about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-btc-black/95 backdrop-blur-md py-4 shadow-xl border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex flex-col">
          <a href="#home" className="group">
            <span className="font-display text-2xl text-btc-cyan tracking-wider leading-none group-hover:text-white transition-colors">
              {BRAND.name}
            </span>
          </a>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            {BRAND.psira}
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-display text-lg tracking-widest hover:text-btc-cyan transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a href="#enrol" className="btn-primary py-2 px-8">
            Enrol Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white hover:text-btc-cyan transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-btc-dark border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="font-display text-xl tracking-widest hover:text-btc-cyan"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
                <a href={`tel:${BRAND.phones[0]}`} className="flex items-center gap-3 text-lg">
                  <Phone size={20} className="text-btc-cyan" />
                  {BRAND.phones[0]}
                </a>
                <a href="#enrol" className="btn-red w-full" onClick={() => setIsOpen(false)}>
                  ENROL NOW
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
