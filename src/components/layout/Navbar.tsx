import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { cn } from '../../utils/cn';
import { CONTENT } from '../../constants/content';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Projects', href: '#projects' },
    { name: 'Shaykosh School', href: '#shaykosh' },
    { name: 'Impact', href: '#impact' },
    { name: 'Get Involved', href: '#involved' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        (scrolled || isOpen) ? 'bg-white shadow-md py-2' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Daryeel Logo" className={cn("transition-all", (scrolled || isOpen) ? "h-12" : "h-16")} />
          {!(scrolled || isOpen) && (
             <span className="text-white font-bold text-lg hidden lg:block leading-tight">
               {CONTENT.organization.name}
             </span>
          )}
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-accent',
                scrolled ? 'text-primary' : 'text-white drop-shadow-md'
              )}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2 text-sm font-medium text-accent">
            <Globe size={16} />
            <span>EN | SO</span>
          </div>
          <a
            href="#donate"
            className="bg-accent hover:bg-accent-dark text-primary font-bold py-2 px-6 rounded-full transition-all"
          >
            Donate
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn('lg:hidden', (scrolled || isOpen) ? 'text-primary' : 'text-white')}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-primary font-medium border-b border-gray-100 pb-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2 text-primary font-medium py-2">
            <Globe size={16} />
            <span>EN | Somali</span>
          </div>
          <a
            href="#donate"
            className="bg-accent text-primary font-bold py-3 text-center rounded-lg mt-2"
            onClick={() => setIsOpen(false)}
          >
            Donate Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
