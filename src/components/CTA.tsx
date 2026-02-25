import { Calendar, Phone } from 'lucide-react';

export default function CTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 to-[#FFD700]/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-effect rounded-2xl p-12 md:p-16 border-gold-glow animate-glow">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Let's Capture Your
              <br />
              <span className="text-gold">Special Moments</span>
            </h2>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Your love story deserves to be told beautifully. Book your date with us today
              and let's create memories that will last a lifetime.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button
                onClick={scrollToContact}
                className="group bg-gold-gradient text-black font-bold px-10 py-5 rounded-lg hover:scale-105 transition-all duration-300 shadow-2xl flex items-center gap-3 text-lg"
              >
                <Calendar className="w-6 h-6" />
                Book Your Date Now
              </button>

              <a
                href="https://wa.me/919930238052"
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-effect border-2 border-[#D4AF37] text-white font-bold px-10 py-5 rounded-lg hover:scale-105 transition-all duration-300 flex items-center gap-3 text-lg hover:bg-[#D4AF37] hover:text-black"
              >
                <Phone className="w-6 h-6" />
                Call Us Now
              </a>
            </div>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-center pt-8 border-t border-gray-700">
              <div>
                <p className="text-gray-400 text-sm mb-1">Limited Slots Available</p>
                <p className="text-2xl font-bold text-gold">Book Early</p>
              </div>
              <div className="hidden md:block w-px h-12 bg-gray-700"></div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Response Time</p>
                <p className="text-2xl font-bold text-gold">Within 24 Hours</p>
              </div>
              <div className="hidden md:block w-px h-12 bg-gray-700"></div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Satisfaction</p>
                <p className="text-2xl font-bold text-gold">100% Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
