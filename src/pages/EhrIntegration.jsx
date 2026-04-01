import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';

const ehrLogos = [
  {
    name: 'TherapyNotes',
    src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6833234874d1d2ed5614326b_TherapyNotes.svg',
  },
  {
    name: 'SimplePractice',
    src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6833234874d1d2ed56143266_SimplePractice.svg',
  },
  {
    name: 'TheraNest',
    src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6833234874d1d2ed56143269_TheraNest.svg',
  },
  {
    name: 'Valant',
    src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6833234874d1d2ed5614326d_Valant.svg',
  },
  {
    name: 'ICANotes',
    src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6833234874d1d2ed56143263_ICANotes.svg',
  },
];

const keyFeatures = [
  {
    title: 'One-Click EHR Sync (No Copy-Paste)',
    description:
      'Send your AI-generated notes directly to your EHR with a single click. No copying, no pasting, no switching tabs.',
  },
  {
    title: 'Built Into Your Current Workflow',
    description:
      'Mentalyc integrates seamlessly with the tools you already use. No new systems to learn, no disruptions to your day.',
  },
  {
    title: 'Smarter Than Documentation',
    description:
      'Beyond notes, Mentalyc surfaces alliance signals and pattern detection so you get clinical insight alongside your documentation.',
  },
  {
    title: 'Chrome Extension for Auto-Fill',
    description:
      'Use the Mentalyc Chrome Extension to autofill notes directly into SimplePractice and other EHR platforms without leaving your browser.',
  },
  {
    title: 'Secure & Compliant Transfer',
    description:
      'All data transfers between Mentalyc and your EHR are encrypted and HIPAA-compliant. Your client data stays protected at every step.',
  },
  {
    title: 'Works With Any EHR',
    description:
      'Direct integrations with top platforms plus a universal copy or export option for any EHR system you use.',
  },
];

const workflowSteps = [
  {
    number: '1',
    title: 'Document Your Session',
    description:
      'Record, upload, or dictate your session using Mentalyc. AI generates a clinically accurate note in seconds.',
  },
  {
    number: '2',
    title: 'Review & Approve',
    description:
      'Review the AI-generated note, make any edits, and approve it with confidence.',
  },
  {
    number: '3',
    title: 'Sync to Your EHR',
    description:
      'Push the note directly to your EHR with one click — or use the Chrome Extension to autofill it into your platform.',
  },
];

export default function EhrIntegration() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                EHR INTEGRATION
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                Augment Your EHR: Best for Therapists with Seamless EHR
                Integration
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                While EHRs handle documentation and billing, Mentalyc provides
                meaningful clinical insight.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
                <Button
                  variant="primary"
                  href="https://www.app.mentalyc.com/register"
                >
                  Try For Free
                </Button>
              </div>
              <ComplianceBadges />
            </div>
            <div>
              <img
                src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6833234874d1d2ed5614326b_TherapyNotes.svg"
                alt="EHR Integration"
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* EHR Logos */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Integrates With the EHRs You Already Use"
            subtitle="Mentalyc connects directly with the most popular EHR platforms in mental health care."
          />
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-12">
            {ehrLogos.map((ehr) => (
              <img
                key={ehr.name}
                src={ehr.src}
                alt={ehr.name}
                className="h-10 md:h-12 grayscale hover:grayscale-0 transition-all duration-200"
              />
            ))}
            <span className="text-gray-500 font-medium text-lg">
              And more
            </span>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="More Than a Connector — A Clinical Layer for Your EHR"
            subtitle="Mentalyc doesn't replace your EHR. It augments it with AI-powered notes, clinical insights, and seamless sync."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {keyFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="How It Works"
            subtitle="Three simple steps to connect Mentalyc with your EHR."
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {workflowSteps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-14 h-14 bg-[#4d65ff] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chrome Extension */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mentalyc Chrome Extension
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Autofill your AI-generated notes directly into SimplePractice and
              other EHRs without leaving your browser. Install the Chrome
              Extension and save even more time.
            </p>
            <Button
              variant="primary"
              href="https://www.app.mentalyc.com/register"
            >
              Try For Free
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
