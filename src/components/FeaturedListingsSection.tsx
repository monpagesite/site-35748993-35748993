import React, { useEffect, useRef } from 'react';
import { MapPin, Maximize2 } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FeaturedListingsSection: React.FC = () => {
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
      id="listings"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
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
          {siteContent.listings.title}
        </h2>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.listings.items.map((listing) => (
            <div
              key={listing.id}
              data-reveal
              className="reveal-item bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {listing.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {listing.title}
                </h3>
                <p className="text-3xl font-bold text-accent mb-4">
                  {listing.price}
                </p>

                {/* Location */}
                <div className="flex items-start gap-2 text-text-muted mb-3">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span className="text-sm">{listing.location}</span>
                </div>

                {/* Area */}
                <div className="flex items-start gap-2 text-text-muted mb-4">
                  <Maximize2 className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span className="text-sm">{listing.area}</span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {listing.features.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-block bg-surface text-text-primary px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8 py-4 font-semibold transition-all duration-300"
          >
            {siteContent.listings.viewAll}
          </a>
        </div>
      </div>
    </section>
  );
};
