import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';
import PricingSection from '@/components/PricingSection';
import TestimonialCard from '@/components/TestimonialCard';

const allianceAreas = [
  {
    number: '1',
    title: 'Therapeutic Foundation',
    description:
      'Emotional regulation, boundaries, and cultural competence — the bedrock of effective therapy.',
    highlights: ['Emotional regulation', 'Boundaries', 'Cultural competence'],
  },
  {
    number: '2',
    title: 'Session Flow & Pacing',
    description:
      'Structure, pacing, and outcome expectations — keeping sessions productive and on track.',
    highlights: ['Structure', 'Pacing', 'Outcome expectations'],
  },
  {
    number: '3',
    title: 'Quality of the Relationship',
    description:
      'Empathy, attunement, and trust — the relational core that drives therapeutic change.',
    highlights: ['Empathy', 'Attunement', 'Trust'],
  },
  {
    number: '4',
    title: 'Therapeutic Process in Action',
    description:
      'Adaptability, resistance, and engagement — how therapy unfolds in real time.',
    highlights: ['Adaptability', 'Resistance', 'Engagement'],
  },
  {
    number: '5',
    title: 'Collaboration & Shared Goals',
    description:
      'Goal agreement, tasks, and progress check-ins — the shared roadmap for treatment.',
    highlights: ['Goal agreement', 'Tasks', 'Progress check-ins'],
  },
];

const coreCapabilities = [
  {
    title: 'Blind Spot Detection',
    description:
      'Uncover patterns you might not notice — from subtle shifts in rapport to missed opportunities for deeper engagement.',
  },
  {
    title: 'Key Quotes',
    description:
      'Surface the most clinically meaningful moments from each session, with direct quotes and context.',
  },
  {
    title: 'Alliance Trend Tracking',
    description:
      'Track the therapeutic relationship over time and see how it evolves across sessions.',
  },
  {
    title: 'Adapts to Your Modality',
    description:
      'Alliance Genie works across CBT, EMDR, psychodynamic, humanistic, and other frameworks.',
  },
];

export default function AllianceGenie() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                ALLIANCE GENIE
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                Your Clinical Compass for Stronger Therapeutic Alliances
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Uncover blind spots and strengthen the therapeutic relationship
                over time with session analytics.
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
                src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/693a7e815fd37269e4401a84_Hero.webp"
                alt="Alliance Genie"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* 5 Alliance Areas */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Five Dimensions of the Therapeutic Alliance"
            subtitle="Alliance Genie analyzes each session across five key areas that research shows drive therapeutic outcomes."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {allianceAreas.map((area) => (
              <div
                key={area.number}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="w-10 h-10 bg-[#4d65ff] text-white rounded-full flex items-center justify-center text-lg font-bold mb-4">
                  {area.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="flex flex-wrap gap-2">
                  {area.highlights.map((h) => (
                    <span
                      key={h}
                      className="bg-blue-50 text-[#4d65ff] text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Core Capabilities"
            subtitle="Actionable insights designed to make you a more effective clinician."
          />
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {coreCapabilities.map((cap) => (
              <div
                key={cap.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <h3 className="text-xl font-semibold mb-3">{cap.title}</h3>
                <p className="text-gray-600">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeading title="What Therapists Are Saying" />
          <div className="mt-12">
            <TestimonialCard
              name="Stanley LeMelle"
              credential="LMFT"
              quote="Reading transcripts helps me come across more the way I want to present myself to clients... it's helped me improve."
              rating={5}
            />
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
