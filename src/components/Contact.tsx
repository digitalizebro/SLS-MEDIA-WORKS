import { useState } from 'react';
import { MapPin, Phone, Instagram, Youtube, Send } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventDate: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hello SLS Media Works!%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AEvent Date: ${formData.eventDate}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/919930238052?text=${whatsappMessage}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Contact <span className="text-gold">Us</span>
          </h2>
          <div className="w-24 h-1 bg-gold-gradient mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Let's Create Something Beautiful Together</h3>
            <p className="text-gray-400 mb-8">
              Fill out the form or reach us directly through WhatsApp. We typically respond within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 transition-all text-white"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 transition-all text-white"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Event Date</label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 transition-all text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-gray-700 rounded-lg focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 transition-all text-white resize-none"
                  placeholder="Tell us about your event..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold-gradient text-black font-bold py-4 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="glass-effect p-6 rounded-lg border-gold-glow">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-4">
                <a
                  href="https://wa.me/919930238052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-[#D4AF37]/20 transition-all group"
                >
                  <FaWhatsapp className="w-6 h-6 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-gray-400">WhatsApp</p>
                    <p className="font-semibold">+91 99302 38052</p>
                  </div>
                </a>

                <a
                  href="tel:+919930238052"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-[#D4AF37]/20 transition-all group"
                >
                  <Phone className="w-6 h-6 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm text-gray-400">Call Us</p>
                    <p className="font-semibold">+91 99302 38052</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                  <MapPin className="w-6 h-6 text-[#D4AF37]" />
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="font-semibold">Naigaon East, Vasai-Virar, Maharashtra</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-lg border-gold-glow">
              <h3 className="text-xl font-bold mb-6">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/slsmediaworks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/5 rounded-lg hover:bg-[#D4AF37]/20 transition-all group"
                >
                  <Instagram className="w-6 h-6 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">Instagram</span>
                </a>
                <a
                  href="https://www.youtube.com/@slsmediaworks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/5 rounded-lg hover:bg-[#D4AF37]/20 transition-all group"
                >
                  <Youtube className="w-6 h-6 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">YouTube</span>
                </a>
              </div>
            </div>

            <div className="glass-effect rounded-lg overflow-hidden border-gold-glow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60381.18551!2d72.8!3d19.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a9eb4f2e8645%3A0x7d8e9b7a8f2e8645!2sNaigaon%20East%2C%20Vasai-Virar%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SLS Media Works Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
