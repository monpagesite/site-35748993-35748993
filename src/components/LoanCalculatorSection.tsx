import React, { useState, useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const LoanCalculatorSection: React.FC = () => {
  const [propertyPrice, setPropertyPrice] = useState<string>('');
  const [ownFunds, setOwnFunds] = useState<string>('');
  const [interestRate, setInterestRate] = useState<string>('');
  const [loanAmount, setLoanAmount] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-reveal]').forEach((el) => {
              el.classList.add('reveal-active');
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

  const calculateLoan = () => {
    const price = parseFloat(propertyPrice);
    const funds = parseFloat(ownFunds);

    if (isNaN(price) || isNaN(funds) || price <= 0) {
      alert('올바른 금액을 입력해주세요.');
      return;
    }

    if (funds >= price) {
      alert('보유 자금이 매물 가격보다 큽니다.');
      return;
    }

    // 70% LTV (Loan-to-Value) assumption
    const calculatedLoan = (price - funds) * 0.7;
    setLoanAmount(calculatedLoan);
  };

  const formatCurrency = (amount: number): string => {
    const eok = Math.floor(amount / 10000);
    const remainder = amount % 10000;

    if (eok === 0) {
      return `${remainder.toLocaleString()}만원`;
    } else if (remainder === 0) {
      return `${eok}억원`;
    } else {
      return `${eok}억 ${remainder.toLocaleString()}만원`;
    }
  };

  return (
    <section
      id="loan-calculator"
      ref={sectionRef}
      className="py-20 md:py-32 bg-gradient-to-br from-primary to-secondary"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Title */}
        <h2
          className="text-4xl md:text-5xl font-bold text-white text-center mb-4"
          style={{
            fontFamily: 'Playfair Display, serif',
            letterSpacing: '-0.02em',
          }}
        >
          {siteContent.loanCalculator.title}
        </h2>
        <p className="text-surface text-center mb-12 text-lg">
          {siteContent.loanCalculator.subtext}
        </p>

        {/* Calculator Card */}
        <div
          data-reveal
          className="reveal-item bg-white rounded-2xl p-8 md:p-10 shadow-2xl"
        >
          <div className="space-y-6">
            {/* Property Price Input */}
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                {siteContent.loanCalculator.fields.propertyPrice.label}
              </label>
              <input
                type="number"
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(e.target.value)}
                placeholder={siteContent.loanCalculator.fields.propertyPrice.placeholder}
                className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 text-lg transition-colors outline-none"
              />
            </div>

            {/* Own Funds Input */}
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                {siteContent.loanCalculator.fields.ownFunds.label}
              </label>
              <input
                type="number"
                value={ownFunds}
                onChange={(e) => setOwnFunds(e.target.value)}
                placeholder={siteContent.loanCalculator.fields.ownFunds.placeholder}
                className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 text-lg transition-colors outline-none"
              />
            </div>

            {/* Interest Rate Input */}
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                {siteContent.loanCalculator.fields.interestRate.label}
              </label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder={siteContent.loanCalculator.fields.interestRate.placeholder}
                className="w-full border-2 border-border focus:border-accent rounded-xl px-4 py-3 text-lg transition-colors outline-none"
              />
            </div>

            {/* Calculate Button */}
            <button
              onClick={calculateLoan}
              className="w-full bg-accent text-white hover:bg-accent-dark rounded-full py-4 font-semibold text-lg mt-6 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
            >
              {siteContent.loanCalculator.button}
            </button>

            {/* Result Display */}
            {loanAmount !== null && (
              <div className="mt-8 pt-8 border-t-2 border-border text-center">
                <p className="text-sm text-text-muted mb-2 font-medium">
                  {siteContent.loanCalculator.resultLabel}
                </p>
                <p className="text-5xl font-bold text-primary mb-4">
                  {formatCurrency(loanAmount)}
                </p>
                <p className="text-xs text-text-muted mt-4 leading-relaxed">
                  {siteContent.loanCalculator.disclaimer}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
