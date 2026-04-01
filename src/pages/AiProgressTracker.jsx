import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';
import PricingSection from '@/components/PricingSection';

const keyFeatures = [
  {
    title: 'Automated Symptom Trend Tracking',
    description:
      'Mentalyc identifies and tracks symptom patterns across sessions without questionnaires or self-report measures.',
  },
  {
    title: 'Goal Progress Visualization',
    description:
      'See how each treatment goal is progressing over time with clear, visual dashboards.',
  },
  {
    title: 'Longitudinal Charts',
    description:
      'View client progress over weeks, months, or the full course of treatment with interactive longitudinal charts.',
  },
  {
    title: 'Session-Based Tracking',
    description:
      'Progress is extracted directly from session content — no extra forms, no extra burden on clients or clinicians.',
  },
  {
    title: 'Evidence-Based Decision Support',
    description:
      'Data-driven insights help you make informed clinical decisions about when to adjust interventions or update treatment plans.',
  },
  {
    title: 'Audit-Ready Documentation',
    description:
      'Progress data is tied directly to session notes and treatment plans, creating a clear paper trail for audits and insurance reviews.',
  },
];

const steps = [
  {
    number: '1',
    title: 'Capture Sessions',
    description:
      'Use Mentalyc to document your sessions as you normally would — record, upload, or dictate.',
  },
  {
    number: '2',
    title: 'AI Analyzes',
    description:
      'Mentalyc AI identifies symptoms, goals, and clinical markers across every session automatically.',
  },
  {
    number: '3',
    title: 'Visualize Progress',
    description:
      'View clear trends, goal attainment, and longitudinal progress in your dashboard — ready for clinical review or audits.',
  },
];

export default function AiProgressTracker() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                AI PROGRESS TRACKER
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                See Real Progress, Session by Session
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                AI-powered therapy progress tracking that reveals symptom
                trends, goal attainment, and longitudinal client progress —
                without questionnaires.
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
                src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6929b7ba8d89d814e7c3bbac_hero-study-01%20(1).webp"
                alt="AI Progress Tracker"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Key Features */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Track Progress Without Extra Burden"
            subtitle="Mentalyc extracts progress data directly from your sessions — no questionnaires, no extra forms, no disruptions to the therapeutic process."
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
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="How It Works"
            subtitle="Three steps from session to actionable progress insights."
          />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {steps.map((step) => (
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

      {/* Pricing */}
      <PricingSection />

      {/* CTA */}
      <CTASection />
    </div>
  );
}
