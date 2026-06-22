import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '서비스', href: '#services' },
    { label: '대출 계산', href: '#loan-calculator' },
    { label: '매물', href: '#listings' },
    { label: '상담 문의', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="text-2xl font-bold text-primary tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            미래 부동산
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium text-text-primary hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
              className="flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-dark transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg"
            >
              <Phone className="w-4 h-4" />
              {siteContent.contact.phone}
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-xl">
          <nav className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block text-base font-medium text-text-primary hover:text-accent transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
              className="flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold text-sm w-full hover:bg-accent-dark transition-all duration-300 shadow-md"
            >
              <Phone className="w-4 h-4" />
              {siteContent.contact.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
