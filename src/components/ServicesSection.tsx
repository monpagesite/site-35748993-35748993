import React, { useEffect, useRef } from 'react';
import { Home, FileCheck, Calculator, Shield, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Home,
  FileCheck,
  Calculator,
  Shield,
};

export const ServicesSection: React.FC = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <h2
          className="text-4xl md:text-5xl font-bold text-primary text-center mb-16"
          style={{
            fontFamily: 'Playfair Display, serif',
            letterSpacing: '-0.02em',
          }}
        >
          {siteContent.services.title}
        </h2>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteContent.services.items.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                data-reveal
                className="reveal-item bg-surface rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold text-primary mt-4 mb-3">
                  {service.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
