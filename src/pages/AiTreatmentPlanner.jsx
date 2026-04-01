import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';
import PricingSection from '@/components/PricingSection';
import TestimonialCard from '@/components/TestimonialCard';

const keyFeatures = [
  {
    title: 'SMART Goal Generation',
    description:
      'Automatically generates Specific, Measurable, Achievable, Relevant, and Time-bound goals based on diagnosis and session content.',
  },
  {
    title: 'One-Click Creation',
    description:
      'Generate a comprehensive, diagnosis-based treatment plan from your session notes with a single click.',
  },
  {
    title: 'Auto-Tracked Progress',
    description:
      'Mentalyc tracks goal progress across sessions so your treatment plan stays up to date without extra work.',
  },
  {
    title: 'Golden Thread Alignment',
    description:
      'Every note, goal, and intervention ties back to the diagnosis — maintaining a clear Golden Thread for audits and payers.',
  },
  {
    title: 'Insurance-Ready Formatting',
    description:
      'Plans are formatted to meet insurance requirements, reducing denials and making authorization smoother.',
  },
];

const approaches = [
  'CBT',
  'EMDR',
  'Psychodynamic',
  'Humanistic',
  'Play Therapy',
  'ABA',
  'Social Work',
  'PMHNP',
  'DBT',
  'ACT',
];

const steps = [
  {
    number: '1',
    title: 'Save Session',
    description:
      'Complete your session and let Mentalyc generate your progress note as usual.',
  },
  {
    number: '2',
    title: 'Generate Plan',
    description:
      'Click to generate a treatment plan — Mentalyc pulls from session data, diagnosis, and clinical context.',
  },
  {
    number: '3',
    title: 'Review & Customize',
    description:
      'Review the plan, adjust goals or interventions, and save. It updates automatically as therapy progresses.',
  },
];

const testimonials = [
  {
    name: 'Karen Martin',
    credential: 'LPC',
    quote:
      'Treatment plans used to be my least favorite part of documentation. Mentalyc makes it so easy — the goals are clinically sound and the formatting is exactly what insurance needs.',
    rating: 5,
  },
  {
    name: 'Liliana Palacios',
    credential: 'Therapist',
    quote:
      'The Golden Thread feature is incredible. Every note connects back to the treatment plan and diagnosis. My audits have never gone smoother.',
    rating: 5,
  },
  {
    name: 'Amber McKinney',
    credential: 'LCSW',
    quote:
      'I can create a full treatment plan in minutes instead of an hour. The SMART goals are well-written and actually reflect what we\'re working on in session.',
    rating: 5,
  },
];

export default function AiTreatmentPlanner() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                AI TREATMENT PLANNER
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                AI Treatment Planner — Get Clear, Goal-Focused Plans in Seconds
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Diagnosis-based, goal-focused treatment plans from session notes
                in minutes.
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
                src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6932c18418153bad7b7857f8_Hero%20(1).webp"
                alt="AI Treatment Planner"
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
            title="Treatment Plans That Actually Save You Time"
            subtitle="From SMART goals to insurance-ready formatting, Mentalyc handles the heavy lifting so you can focus on clinical care."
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

      {/* Supported Approaches */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Works With Your Therapeutic Approach"
            subtitle="Mentalyc generates treatment plans tailored to your modality and clinical framework."
          />
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {approaches.map((approach) => (
              <span
                key={approach}
                className="bg-gray-100 text-gray-800 px-5 py-2.5 rounded-full text-sm font-medium"
              >
                {approach}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="How It Works"
            subtitle="Create a comprehensive treatment plan in three simple steps."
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

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="What Therapists Are Saying" />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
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
