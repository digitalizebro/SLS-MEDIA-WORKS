import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../images/logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => scrollToSection('home')}
          >
            <img 
              src={logo} 
              alt="SLS Media Works Logo" 
              className="w-16 h-16 object-contain"
            />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-[#D4AF37] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-[#D4AF37] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-[#D4AF37] transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-white hover:text-[#D4AF37] transition-colors">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-[#D4AF37] transition-colors">
              Contact
            </button>
          </div>

          <div className="hidden lg:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gold-gradient text-black font-semibold px-6 py-3 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              Book Now
            </button>
          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 glass-effect rounded-lg p-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-[#D4AF37] transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-[#D4AF37] transition-colors text-left">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-white hover:text-[#D4AF37] transition-colors text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('portfolio')} className="text-white hover:text-[#D4AF37] transition-colors text-left">
                Portfolio
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-[#D4AF37] transition-colors text-left">
                Contact
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gold-gradient text-black font-semibold px-6 py-3 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
