import { Heart, Award, Users, Star } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4 block">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Who We <span className="text-gold">Are</span>
          </h2>
          <div className="w-24 h-1 bg-gold-gradient mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              <span className="text-gold font-semibold">SLS Media Works</span> is a professional photography and cinematography studio
              specializing in weddings, pre-weddings, portraits, and cultural ceremonies. Based in Naigaon East, Vasai-Virar, Maharashtra,
              we bring over 5 years of experience in capturing life's most precious moments.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              We transform emotions into timeless visual stories, combining artistic vision with technical excellence.
              Our passionate team believes that every moment deserves to be captured beautifully, creating memories
              that you'll treasure forever.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              From traditional Buddhist and Maharashtrian weddings to contemporary pre-wedding shoots,
              we adapt our style to perfectly match your vision while maintaining the highest standards of quality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="glass-effect p-4 rounded-lg border-gold-glow hover:scale-105 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Wedding Photography"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              </div>
              <div className="glass-effect p-4 rounded-lg border-gold-glow hover:scale-105 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/2253842/pexels-photo-2253842.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Pre Wedding"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="glass-effect p-4 rounded-lg border-gold-glow hover:scale-105 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Bride Photography"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              </div>
              <div className="glass-effect p-4 rounded-lg border-gold-glow hover:scale-105 transition-transform duration-300">
                <img
                  src="https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Wedding Moments"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass-effect p-6 rounded-lg text-center hover:border-gold-glow transition-all duration-300">
            <Heart className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Passionate</h3>
            <p className="text-gray-400 text-sm">Dedicated to excellence</p>
          </div>
          <div className="glass-effect p-6 rounded-lg text-center hover:border-gold-glow transition-all duration-300">
            <Award className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Professional</h3>
            <p className="text-gray-400 text-sm">Top-tier equipment</p>
          </div>
          <div className="glass-effect p-6 rounded-lg text-center hover:border-gold-glow transition-all duration-300">
            <Users className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Experienced</h3>
            <p className="text-gray-400 text-sm">Skilled team</p>
          </div>
          <div className="glass-effect p-6 rounded-lg text-center hover:border-gold-glow transition-all duration-300">
            <Star className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Trusted</h3>
            <p className="text-gray-400 text-sm">500+ happy clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
