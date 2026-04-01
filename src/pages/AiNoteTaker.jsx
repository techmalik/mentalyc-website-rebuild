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
    title: 'Flexible Recording Options',
    description:
      'Record live, upload audio, or dictate after session — Mentalyc adapts to how you work.',
  },
  {
    title: 'Multiple Note Formats',
    description:
      'Generate SOAP, DAP, BIRP, PIRP, GIRP, and more — pick the format that fits your practice.',
  },
  {
    title: '100+ Customizable Templates',
    description:
      'Start with a proven template or build your own. Every note matches your clinical voice.',
  },
  {
    title: 'EHR Integration',
    description:
      'Send notes directly to SimplePractice, TherapyNotes, TheraNest, and other EHRs with one click.',
  },
  {
    title: 'Auto-Computed CPT Codes',
    description:
      'CPT codes are automatically suggested based on session content, saving you time on billing.',
  },
];

const modalities = [
  'CBT',
  'EMDR',
  'EFT',
  'IFS',
  'Play Therapy',
  'Psychodynamic',
  'DBT',
  'ACT',
  'Motivational Interviewing',
  'Solution-Focused',
  'Narrative Therapy',
  'Somatic',
];

const steps = [
  {
    number: '1',
    title: 'Capture',
    description:
      'Record your session live, upload an audio file, or dictate your notes after the session.',
  },
  {
    number: '2',
    title: 'Generate',
    description:
      'Mentalyc AI transforms your session into a clinically accurate, formatted note in seconds.',
  },
  {
    number: '3',
    title: 'Review & Save',
    description:
      'Review, make any edits, and push directly to your EHR. Done.',
  },
];

const testimonials = [
  {
    name: 'Katherine Killham',
    credential: 'LPC',
    location: 'SC',
    quote:
      'Mentalyc has been a game-changer for my practice. I used to spend hours after work catching up on notes. Now I finish them before I leave the office.',
    rating: 5,
  },
  {
    name: 'Karen Martin',
    credential: 'LPC',
    location: 'TX',
    quote:
      'The notes are incredibly accurate and capture the clinical nuances that matter. It actually sounds like me.',
    rating: 5,
  },
  {
    name: 'Jack Marchant',
    credential: 'CDCII',
    location: 'AK',
    quote:
      'I was skeptical about AI notes, but the quality blew me away. My documentation has never been this thorough or consistent.',
    rating: 5,
  },
];

export default function AiNoteTaker() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                AI NOTES WITH CLINICAL DEPTH
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
                Stay Present, Let Notes Write Themselves
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                AI therapy notes — from intake to progress and treatment plans,
                your client's story stays connected and secure.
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
                src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/693045687ed239d07ab3d3e6_hero%20-%20progress%20note%20taker%20-%20V3%20(1).webp"
                alt="AI Note Taker"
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
            title="More Than Notes — A Connected Clinical Workflow"
            subtitle="Mentalyc doesn't just transcribe. It understands the clinical context and generates documentation that tells your client's story."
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

      {/* Notes That Match Your Style */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Notes & Plans That Match Your Style"
            subtitle="Mentalyc adapts to your clinical voice, theoretical orientation, and preferred note format. It supports the modalities you use every day."
          />
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {modalities.map((modality) => (
              <span
                key={modality}
                className="bg-gray-100 text-gray-800 px-5 py-2.5 rounded-full text-sm font-medium"
              >
                {modality}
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
            subtitle="Three simple steps to transform your session into polished clinical documentation."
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
