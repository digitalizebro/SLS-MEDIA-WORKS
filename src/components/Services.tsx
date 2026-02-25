import { Camera, Heart, User, Film, Sparkles, Calendar, Church, Users2 } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function Services() {
  const services: Service[] = [
    {
      icon: <Camera className="w-10 h-10" />,
      title: 'Wedding Photography',
      description: 'Comprehensive coverage of your special day with artistic shots and candid moments that tell your unique love story.',
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: 'Pre-Wedding Shoot',
      description: 'Creative and romantic pre-wedding sessions at stunning locations, capturing your chemistry and excitement.',
    },
    {
      icon: <Church className="w-10 h-10" />,
      title: 'Buddhist Wedding Shoot',
      description: 'Specialized coverage of Buddhist wedding ceremonies with deep understanding of traditions and cultural significance.',
    },
    {
      icon: <Users2 className="w-10 h-10" />,
      title: 'Maharashtrian Wedding',
      description: 'Expert documentation of Maharashtrian wedding rituals, capturing every traditional moment with authenticity.',
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Bride To Be Shoot',
      description: 'Elegant bridal portraits that capture your beauty, grace, and excitement as you prepare for your big day.',
    },
    {
      icon: <Calendar className="w-10 h-10" />,
      title: 'Wedding Moments',
      description: 'Candid photography capturing genuine emotions, laughter, tears, and joy throughout your celebration.',
    },
    {
      icon: <User className="w-10 h-10" />,
      title: 'Portrait Photography',
      description: 'Professional portrait sessions for individuals and families, showcasing personality and style.',
    },
    {
      icon: <Film className="w-10 h-10" />,
      title: 'Cinematography',
      description: 'Cinematic wedding films with professional editing, creating a movie-like experience of your special day.',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What We <span className="text-gold">Offer</span>
          </h2>
          <div className="w-24 h-1 bg-gold-gradient mx-auto mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From traditional ceremonies to contemporary celebrations, we offer comprehensive photography and cinematography services
            tailored to your unique vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group glass-effect p-6 rounded-lg border border-transparent hover:border-[#D4AF37] transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#D4AF37]/20"
            >
              <div className="text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>
              <button
                onClick={scrollToContact}
                className="text-[#D4AF37] font-semibold text-sm hover:text-[#FFD700] transition-colors flex items-center gap-2 group-hover:gap-3"
              >
                Book Now
                <span className="text-lg">→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 glass-effect p-8 rounded-lg border-gold-glow text-center">
          <h3 className="text-2xl font-bold mb-4">
            Looking for a <span className="text-gold">Custom Package</span>?
          </h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Every celebration is unique. We offer customized packages tailored to your specific needs and budget.
            Get in touch to discuss your requirements.
          </p>
          <button
            onClick={scrollToContact}
            className="bg-gold-gradient text-black font-semibold px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            Get Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
}
