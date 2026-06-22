import React, { useEffect, useRef } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('reveal-active');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 bg-gradient-to-b from-background to-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content — 60% */}
          <div className="lg:col-span-7 space-y-8">
            {/* Badge */}
            <div data-reveal className="reveal-item inline-block">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="reveal-item text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight max-w-2xl"
              style={{
                fontFamily: 'Playfair Display, serif',
                letterSpacing: '-0.02em',
              }}
            >
              {siteContent.hero.headline.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < siteContent.hero.headline.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="reveal-item text-lg md:text-xl text-text-muted leading-relaxed max-w-xl"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div data-reveal className="reveal-item flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={scrollToContact}
                className="bg-accent text-white hover:bg-accent-dark rounded-full px-8 py-4 font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                {siteContent.hero.cta.primary}
              </button>
              <a
                href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
                className="text-primary hover:text-accent flex items-center gap-2 py-4 font-medium group transition-colors"
              >
                {siteContent.hero.cta.secondary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Operating Hours Badge */}
            <div data-reveal className="reveal-item flex items-center gap-2 text-sm text-text-muted pt-4">
              <Clock className="w-4 h-4" />
              <span>{siteContent.hero.operatingHours}</span>
            </div>
          </div>

          {/* Right Visual — 40% */}
          <div className="lg:col-span-5 relative h-[400px] lg:h-[600px]">
            {/* Abstract Geometric Shapes */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="absolute w-72 h-72 md:w-96 md:h-96 bg-primary rounded-3xl shadow-2xl"
                style={{
                  transform: 'rotate(-3deg) translateX(-20px)',
                  opacity: 0.95,
                }}
              />
              <div
                className="absolute w-64 h-64 md:w-80 md:h-80 bg-accent/20 rounded-3xl backdrop-blur-sm"
                style={{
                  transform: 'rotate(5deg) translate(40px, 30px)',
                }}
              />
              <div
                className="absolute w-56 h-56 md:w-72 md:h-72 bg-secondary/10 rounded-3xl backdrop-blur-sm"
                style={{
                  transform: 'rotate(-8deg) translate(-30px, 50px)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
