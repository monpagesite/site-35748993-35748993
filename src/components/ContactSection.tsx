import React, { useState, useEffect, useRef } from 'react';
import { Phone, MapPin, Clock, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: '',
    message: '',
    privacy: false,
  });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('reveal-active');
              }, index * 50);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacy) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    // In production, this would send to a backend
    alert('상담 신청이 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.');
    setFormData({
      name: '',
      phone: '',
      email: '',
      propertyType: '',
      message: '',
      privacy: false,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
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
            {siteContent.contactSection.title}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.contactSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Phone */}
            <div data-reveal className="reveal-item bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {siteContent.contactSection.phone.label}
                  </h3>
                  <a
                    href={`tel:${siteContent.contactSection.phone.number.replace(/-/g, '')}`}
                    className="text-2xl font-bold text-accent hover:text-accent-dark transition-colors"
                  >
                    {siteContent.contactSection.phone.number}
                  </a>
                  <p className="text-sm text-text-muted mt-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {siteContent.contactSection.phone.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Office */}
            <div data-reveal className="reveal-item bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {siteContent.contactSection.office.label}
                  </h3>
                  <p className="text-text-primary leading-relaxed">
                    {siteContent.contactSection.office.address}
                  </p>
                  <p className="text-sm text-text-muted mt-2">
                    {siteContent.contactSection.office.note}
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div data-reveal className="reveal-item bg-surface rounded-2xl overflow-hidden h-64 flex items-center justify-center border-2 border-border">
              <div className="text-center text-text-muted">
                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">오시는 길 지도</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div data-reveal className="reveal-item bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-primary mb-6">
              {siteContent.contactSection.form.title}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  {siteContent.contactSection.form.fields.name}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 transition-colors outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  {siteContent.contactSection.form.fields.phone}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 transition-colors outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  {siteContent.contactSection.form.fields.email}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 transition-colors outline-none"
                />
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  {siteContent.contactSection.form.fields.propertyType}
                </label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 transition-colors outline-none"
                >
                  <option value="">선택해주세요</option>
                  {siteContent.contactSection.form.propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  {siteContent.contactSection.form.fields.message}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 transition-colors outline-none resize-none"
                />
              </div>

              {/* Privacy Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="privacy"
                  id="privacy"
                  checked={formData.privacy}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-accent focus:ring-accent"
                />
                <label htmlFor="privacy" className="text-sm text-text-muted">
                  {siteContent.contactSection.form.privacy}
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent text-white hover:bg-accent-dark rounded-full py-4 font-semibold text-lg transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                {siteContent.contactSection.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
