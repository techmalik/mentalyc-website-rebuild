import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';
import TestimonialCard from '@/components/TestimonialCard';

const features = [
  {
    title: 'Unlimited notes per seat',
    description: 'Every clinician gets unlimited AI-generated notes with team management built in.',
  },
  {
    title: 'Easy clinician onboarding',
    description: 'Invite clinicians in seconds with role assignment and permissions control.',
  },
  {
    title: 'Practice owner oversight',
    description: 'Full visibility into all clinician records from a centralized admin dashboard.',
  },
  {
    title: 'Alliance Genie\u2122 analytics',
    description: 'Therapeutic alliance analytics that surface relationship dynamics across sessions.',
  },
  {
    title: 'AI Treatment Planner',
    description: 'Generate treatment plans with SMART goals aligned to clinical evidence.',
  },
  {
    title: 'Multiple client types',
    description: 'Support for individuals, couples, families, and group therapy sessions.',
  },
  {
    title: 'Auto-computed CPT codes',
    description: 'CPT codes generated automatically from session data to streamline billing.',
  },
  {
    title: 'Supervision notes',
    description: 'Create supervision-ready notes and reports for clinical oversight.',
  },
];

export default function GroupPractice() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                AI-Powered Clinical Intelligence for Group Practices
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                Automates notes, treatment plans, progress tracking, and team
                management at one per-seat price.
              </p>
              <Button href="https://www.app.mentalyc.com/register">
                Try Mentalyc for Free
              </Button>
            </div>
            <div>
              <img
                src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/696ddd1a1fd67ed8ef589e3a_mockup%201.webp"
                alt="Mentalyc group practice dashboard"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Everything Your Group Practice Needs"
            subtitle="One platform for clinical documentation, team management, and outcome tracking."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-[#4d65ff]/10 flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5 text-[#4d65ff]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Pricing */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Team Pricing"
            subtitle="Simple per-seat pricing with unlimited notes for every clinician."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Monthly */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm text-center">
              <h3 className="text-lg font-semibold text-gray-500 mb-2">
                Monthly
              </h3>
              <div className="mb-4">
                <span className="text-5xl font-bold">$59.99</span>
                <span className="text-gray-500">/seat/mo</span>
              </div>
              <p className="text-gray-600 mb-6">Unlimited notes per seat</p>
              <Button
                variant="outline"
                href="https://www.app.mentalyc.com/register"
                className="w-full justify-center"
              >
                Get Started
              </Button>
            </div>
            {/* Annual */}
            <div className="bg-white rounded-2xl p-8 border-2 border-[#4d65ff] shadow-md text-center relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4d65ff] text-white text-xs font-semibold px-3 py-1 rounded-full">
                Best Value
              </span>
              <h3 className="text-lg font-semibold text-gray-500 mb-2">
                Annual
              </h3>
              <div className="mb-4">
                <span className="text-5xl font-bold">$49.99</span>
                <span className="text-gray-500">/seat/mo</span>
              </div>
              <p className="text-gray-600 mb-6">Unlimited notes per seat</p>
              <Button
                variant="primary"
                href="https://www.app.mentalyc.com/register"
                className="w-full justify-center"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <TestimonialCard
            name="Sasha Kendall"
            credential="LCSW"
            location="IN"
            quote="Mentalyc makes us therapists be able to do our jobs much better and focus on our jobs — not the busy work — and connect with clients."
            rating={5}
          />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <TrustBar />
        </div>
      </section>

      {/* Compliance Badges */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <ComplianceBadges className="justify-center" />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
