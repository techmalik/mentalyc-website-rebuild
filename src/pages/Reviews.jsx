import { cn } from '@/lib/utils';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';
import TestimonialCard from '@/components/TestimonialCard';

const noteTakerReviews = [
  {
    name: 'Amber McKinney',
    credential: 'LPC',
    quote:
      'Mentalyc has been a game changer for my practice. The AI note taker captures the session so accurately that I can focus entirely on my client.',
    rating: 5,
  },
  {
    name: 'Kara-Myung Jin Purves',
    credential: 'LMFT',
    quote:
      'I was skeptical at first, but Mentalyc produces notes that genuinely reflect my clinical voice. It saves me hours every week.',
    rating: 5,
  },
  {
    name: 'Jack Marchant',
    credential: 'LCSW',
    quote:
      'The note quality is outstanding. Mentalyc understands therapeutic language in a way other tools simply do not.',
    rating: 5,
  },
];

const treatmentPlannerReviews = [
  {
    name: 'Karen Martin',
    credential: 'PhD',
    quote:
      'The AI Treatment Planner generates SMART goals that are clinically sound. It has streamlined my treatment planning process tremendously.',
    rating: 5,
  },
  {
    name: 'Kelley Dodson',
    credential: 'LCSW',
    quote:
      'I love how the treatment planner aligns goals with evidence-based interventions. It saves time and improves the quality of my plans.',
    rating: 5,
  },
];

const progressTrackerReviews = [
  {
    name: 'Stanley LeMelle',
    credential: 'PsyD',
    quote:
      'Being able to track client progress over time with real data has changed how I approach therapy. Mentalyc makes outcomes visible.',
    rating: 5,
  },
  {
    name: 'Amber McKinney',
    credential: 'LPC',
    quote:
      'The progress tracker helps me show clients their growth in concrete terms. It boosts their motivation and mine.',
    rating: 5,
  },
  {
    name: 'Sophia Bakker',
    credential: 'LMHC',
    quote:
      'I can finally measure what matters in therapy. The progress tracking feature gives me insights I never had before.',
    rating: 5,
  },
];

const allianceGenieReviews = [
  {
    name: 'Jaimy Haskins',
    credential: 'LPC',
    quote:
      'Alliance Genie gives me a window into the therapeutic relationship I could not see before. It highlights ruptures early so I can repair them.',
    rating: 5,
  },
  {
    name: 'Kelley Dodson',
    credential: 'LCSW',
    quote:
      'The alliance analytics are like having a clinical supervisor review every session. Incredibly valuable for professional growth.',
    rating: 5,
  },
  {
    name: 'David Flowers',
    credential: 'PhD',
    quote:
      'Alliance Genie has deepened my understanding of client dynamics. It surfaces patterns I might have otherwise missed.',
    rating: 5,
  },
];

const additionalTestimonials = [
  {
    name: 'Jessica Linkins',
    credential: 'MD',
    quote:
      'As a psychiatrist, I need documentation that is thorough and clinically precise. Mentalyc delivers exactly that.',
    rating: 5,
  },
  {
    name: 'Benjamen Saenz',
    credential: 'LPC',
    location: 'WV',
    quote:
      'Mentalyc has given me back my evenings. I no longer spend hours after work writing notes. The quality is better than what I was producing manually.',
    rating: 5,
  },
  {
    name: 'Katherine Killham',
    credential: 'LMFT',
    location: 'SC',
    quote:
      'I recommend Mentalyc to every therapist I know. It reduces burnout and improves documentation quality simultaneously.',
    rating: 5,
  },
  {
    name: 'Sasha Kendall',
    credential: 'LCSW',
    location: 'IN',
    quote:
      'Mentalyc makes us therapists be able to do our jobs much better and focus on our jobs — not the busy work — and connect with clients.',
    rating: 5,
  },
];

function ReviewSection({ title, reviews }) {
  return (
    <div>
      <h3 className="text-2xl md:text-3xl font-bold mb-8">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, i) => (
          <TestimonialCard
            key={i}
            name={review.name}
            credential={review.credential}
            location={review.location}
            quote={review.quote}
            rating={review.rating}
            image={review.image}
          />
        ))}
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Therapist Success Stories with Mentalyc
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by 30,000 of mental health professionals to document
            sessions, strengthen therapeutic alliance, and see real client
            progress — without losing their clinical voice.
          </p>
        </div>
      </section>

      {/* Video Embed */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative w-full overflow-hidden rounded-2xl shadow-lg aspect-video">
            <iframe
              src="https://www.youtube.com/embed/EWMg737CwlE"
              title="Mentalyc therapist review"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Review Sections by Product */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 space-y-20">
          <ReviewSection
            title="Mentalyc AI Note Taker Reviews"
            reviews={noteTakerReviews}
          />
          <ReviewSection
            title="Mentalyc AI Treatment Planner Reviews"
            reviews={treatmentPlannerReviews}
          />
          <ReviewSection
            title="Mentalyc AI Progress Tracker Reviews"
            reviews={progressTrackerReviews}
          />
          <ReviewSection
            title={
              <>
                Mentalyc Alliance Genie™ Reviews
              </>
            }
            reviews={allianceGenieReviews}
          />
        </div>
      </section>

      {/* Additional Testimonials */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="More Therapist Stories"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalTestimonials.map((review, i) => (
              <TestimonialCard
                key={i}
                name={review.name}
                credential={review.credential}
                location={review.location}
                quote={review.quote}
                rating={review.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Security Brief */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading
            title="Your Data Is Safe with Mentalyc"
            subtitle="HIPAA compliant, SOC 2 Type II certified, and PHIPA approved. No recordings stored. No model training on your data."
            className="mb-8"
          />
          <ComplianceBadges className="justify-center" />
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
