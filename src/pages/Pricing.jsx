import { useState } from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import PricingSection from '@/components/PricingSection';
import CTASection from '@/components/CTASection';

const faqs = [
  {
    q: 'Is there a free trial?',
    a: 'Yes. Mentalyc offers a 14-day free trial with full PRO access, including 15 notes. No credit card required.',
  },
  {
    q: 'Can I save money by choosing annual billing?',
    a: 'Yes. By choosing annual billing you can save up to $300 USD compared to monthly billing.',
  },
  {
    q: 'Is there a discount for pre-licensed therapists?',
    a: 'Yes. Mentalyc offers an exclusive discount for pre-licensed therapists, interns, and trainees working independently toward licensure.',
  },
  {
    q: 'How do I manage my subscription?',
    a: "Go to your profile and click 'Manage subscription.' From there you can view invoices, update payment details, and make changes.",
  },
  {
    q: 'What is the difference between individual plans and Team plan?',
    a: 'Individual plans differ by monthly note volume and feature access. The Team plan offers unlimited notes per seat, seat management, and full feature access.',
  },
  {
    q: 'Is Mentalyc HIPAA compliant?',
    a: 'Yes. Mentalyc is HIPAA compliant, PHIPA certified for Canadian practitioners, and SOC 2 Type II compliant.',
  },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 text-left cursor-pointer"
      >
        <span className="text-lg font-medium text-gray-900">{question}</span>
        <svg
          className={cn(
            'w-5 h-5 text-gray-500 flex-shrink-0 ml-4 transition-transform duration-200',
            open && 'rotate-180'
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-5 text-gray-600 leading-relaxed">{answer}</div>
      )}
    </div>
  );
}

export default function Pricing() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            No contracts. No surprise fees.
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <PricingSection />

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeading title="Frequently Asked Questions" className="mb-12" />
          <div className="divide-y divide-gray-200 border-t border-gray-200">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <TrustBar />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
