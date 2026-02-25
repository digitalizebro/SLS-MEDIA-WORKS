import { Play, Calendar } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
          Capturing Timeless
          <br />
          <span className="text-gold">Love Stories</span>
        </h1>

        <div className="mb-6">
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">
            || We Capture Your Best Moments ||
          </span>
        </div>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Premium Wedding & Event Photography | Cinematography
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection('contact')}
            className="group bg-gold-gradient text-black font-semibold px-8 py-4 rounded-lg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Book Now
          </button>
          <button
            onClick={() => scrollToSection('portfolio')}
            className="group glass-effect border border-[#D4AF37] text-white font-semibold px-8 py-4 rounded-lg hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
