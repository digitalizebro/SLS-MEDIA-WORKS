import { Instagram, Youtube, MapPin, Phone, Heart } from 'lucide-react';
import logo from '../images/logo.png';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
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

            <p className="text-gray-400 mb-4 text-sm">
              Professional photography and cinematography studio specializing in weddings and special events.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/slsmediaworks"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-effect p-3 rounded-lg hover:bg-[#D4AF37] hover:text-black transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@slsmediaworks"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-effect p-3 rounded-lg hover:bg-[#D4AF37] hover:text-black transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('portfolio')} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Wedding Photography</li>
              <li className="text-gray-400">Pre-Wedding Shoots</li>
              <li className="text-gray-400">Buddhist Weddings</li>
              <li className="text-gray-400">Maharashtrian Weddings</li>
              <li className="text-gray-400">Portrait Photography</li>
              <li className="text-gray-400">Cinematography</li>
              <li className="text-gray-400">Event Coverage</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Call / WhatsApp</p>
                  <a href="tel:+919930238052" className="text-white hover:text-[#D4AF37] transition-colors">
                    +91 99302 38052
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white text-sm">Naigaon East, Vasai-Virar, Maharashtra, India</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} SLS MEDIA WORKS. All Rights Reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" /> for capturing beautiful moments
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
