import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CONTENT } from '../../constants/content';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-primary text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative logo watermark */}
      <img
        src="/logo.png"
        alt=""
        className="absolute top-0 right-0 h-96 opacity-[0.03] -mr-24 -mt-24 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <img src="/logo.png" alt="Daryeel Logo" className="h-20 mb-8" />
            <p className="text-blue-100 mb-8 font-light italic leading-relaxed">
              "{CONTENT.organization.tagline}"
            </p>
            <div className="flex gap-4">
               {/* Lucide-react doesn't have social icons in all versions, using text for now or simple SVG placeholders if needed */}
               <span className="text-accent font-bold">Social:</span>
               <a href="#" className="text-blue-100 hover:text-accent transition-colors underline">FB</a>
               <a href="#" className="text-blue-100 hover:text-accent transition-colors underline">TW</a>
               <a href="#" className="text-blue-100 hover:text-accent transition-colors underline">IG</a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-accent">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Projects', 'Shaykosh School', 'Impact', 'Get Involved', 'Gallery'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-blue-100 hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-accent">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="text-accent shrink-0" size={20} />
                <span className="text-blue-100">{CONTENT.contact.email}</span>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="text-accent shrink-0" size={20} />
                <span className="text-blue-100">{CONTENT.contact.phone}</span>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="text-accent shrink-0" size={20} />
                <span className="text-blue-100">{CONTENT.contact.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-accent">Newsletter</h4>
            <p className="text-blue-100 mb-6 text-sm">Stay updated with our latest projects and impact reports.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-200/50 focus:outline-none focus:border-accent"
              />
              <button className="w-full bg-accent text-primary font-bold py-3 rounded-xl hover:bg-accent-dark transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-blue-200/60 text-sm">
            © {new Date().getFullYear()} {CONTENT.organization.name}. All rights reserved.
          </div>
          <div className="text-accent font-bold italic text-lg">
            {CONTENT.organization.slogan}
          </div>
          <div className="flex gap-6 text-sm text-blue-200/60">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
