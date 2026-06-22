import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3
              className="text-3xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              미래 부동산
            </h3>
            <p className="text-surface leading-relaxed mb-6">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">바로가기</h4>
            <nav className="space-y-3">
              {siteContent.footer.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block text-surface hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">연락처</h4>
            <div className="space-y-3 text-surface">
              <a
                href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{siteContent.contact.phone}</span>
              </a>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{siteContent.contact.email}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <span className="text-sm leading-relaxed">
                  {siteContent.contact.address}
                </span>
              </div>
            </div>
          </div>

          {/* Business Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">사업자 정보</h4>
            <div className="space-y-2 text-surface text-sm">
              <p>
                <span className="font-medium">대표:</span> 김미래
              </p>
              <p>
                <span className="font-medium">사업자등록번호:</span>{' '}
                {siteContent.contact.businessNumber}
              </p>
              <p>
                <span className="font-medium">중개사무소 등록번호:</span>{' '}
                {siteContent.contact.license}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-secondary">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-surface">
            <p>{siteContent.footer.copyright}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                이용약관
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
