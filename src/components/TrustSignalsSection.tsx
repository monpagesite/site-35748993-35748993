import React, { useEffect, useRef } from 'react';
import { Award, Building2, Users, TrendingUp, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  Building2,
  Users,
  TrendingUp,
};

export const TrustSignalsSection: React.FC = () => {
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

  const scrollToContact = () => {
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="trust"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-primary mb-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              letterSpacing: '-0.02em',
            }}
          >
            {siteContent.trustSignals.title}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.trustSignals.subtitle}
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {siteContent.trustSignals.credentials.map((credential, index) => {
            const Icon = iconMap[credential.icon];
            return (
              <div
                key={index}
                data-reveal
                className="reveal-item text-center p-8 rounded-2xl bg-surface hover:shadow-lg transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wide mb-2">
                  {credential.label}
                </h3>
                <p className="text-2xl font-bold text-primary">
                  {credential.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="bg-accent text-white hover:bg-accent-dark rounded-full px-8 py-4 font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            {siteContent.trustSignals.cta}
          </button>
        </div>
      </div>
    </section>
  );
};
