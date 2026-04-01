import { cn } from '@/lib/utils';
import SectionHeading from '@/components/SectionHeading';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';

const securityFeatures = [
  {
    title: 'HIPAA, PHIPA, & SOC 2 compliant AI generated note',
    description:
      'Designed and audited to meet healthcare privacy and security requirements.',
    icon: (
      <svg className="w-8 h-8 text-[#4d65ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Custom BAA for your practice',
    description:
      'A Business Associate Agreement is always available, so data responsibility is clear.',
    icon: (
      <svg className="w-8 h-8 text-[#4d65ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: 'Encrypted Data',
    description: 'Anonymized transcriptions. Fully encrypted data.',
    icon: (
      <svg className="w-8 h-8 text-[#4d65ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: 'No recordings stored',
    description:
      'Session recordings are audio-only and are not kept after the note is created.',
    icon: (
      <svg className="w-8 h-8 text-[#4d65ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
      </svg>
    ),
  },
  {
    title: 'Never train on data',
    description:
      "Your data is yours. It's never used to train AI models, sold, or shared with third parties.",
    icon: (
      <svg className="w-8 h-8 text-[#4d65ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
  },
  {
    title: 'Informed Consent',
    description:
      'Informed consent templates you can share with clients, ready to use.',
    icon: (
      <svg className="w-8 h-8 text-[#4d65ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 013.375 3.375M9 15l2.25 2.25L15 12" />
      </svg>
    ),
  },
];

export default function Security() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Stay Compliant, Keep Every Client Safe
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            HIPAA + SOC 2, anonymized notes, no recordings stored, no model
            training, ethics-committee approved.
          </p>
        </div>
      </section>

      {/* Security Features Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Badges */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading
            title="Certified and Audited"
            subtitle="Mentalyc meets the highest standards for healthcare data security."
            className="mb-12"
          />
          <ComplianceBadges className="justify-center" />
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <blockquote className="text-2xl md:text-3xl font-medium text-gray-800 italic leading-relaxed mb-6">
            &ldquo;Radical data transparency is what healthcare needs...with new
            technologies, such as AI, it is even more important to keep everyone
            informed.&rdquo;
          </blockquote>
          <p className="text-gray-600 font-medium">
            &mdash; Kevin Ramotar, Clinical leader in Digital Health
          </p>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
