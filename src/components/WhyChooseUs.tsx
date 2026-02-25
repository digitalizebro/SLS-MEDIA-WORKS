import { Palette, Video, Users, Clock, Award, Lightbulb } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: 'Creative Storytelling',
      description: 'We craft unique visual narratives that capture the essence of your special moments with artistic flair.',
    },
    {
      icon: <Video className="w-12 h-12" />,
      title: 'Professional Equipment',
      description: 'State-of-the-art cameras, lenses, and lighting equipment ensuring the highest quality output.',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Experienced Team',
      description: '5+ years of experience with a skilled team passionate about creating timeless memories.',
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: 'Cinematic Editing',
      description: 'Professional post-production with color grading and editing that brings your story to life.',
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: 'On-Time Delivery',
      description: 'Committed to delivering your photos and films within the promised timeframe, every time.',
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Customer Satisfaction',
      description: '500+ happy clients and countless five-star reviews speak to our dedication and quality.',
    },
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Makes Us <span className="text-gold">Different</span>
          </h2>
          <div className="w-24 h-1 bg-gold-gradient mx-auto mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We combine technical expertise with artistic vision to create photography and cinematography
            that exceeds expectations and stands the test of time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group glass-effect p-8 rounded-lg hover:border-gold-glow transition-all duration-300 hover:scale-105"
            >
              <div className="text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-gold transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="glass-effect inline-block p-8 rounded-lg border-gold-glow">
            <p className="text-2xl md:text-3xl font-bold mb-4">
              Ready to create <span className="text-gold">magic</span> together?
            </p>
            <p className="text-gray-400 mb-6">
              Let's discuss how we can make your special day unforgettable
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gold-gradient text-black font-semibold px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
