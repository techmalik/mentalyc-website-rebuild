import { cn } from '@/lib/utils';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';

const coreValues = [
  {
    title: 'Curiosity',
    description:
      'We ask hard questions and dig deep to understand the real challenges therapists face every day.',
  },
  {
    title: 'Care',
    description:
      'We build for the health of healers. Every feature reflects our commitment to clinician well-being and client safety.',
  },
  {
    title: 'Collaboration',
    description:
      'We co-create with therapists, researchers, and clinical leaders to ensure our tools serve real clinical needs.',
  },
  {
    title: 'Trust',
    description:
      'We earn trust through radical transparency, rigorous security, and an unwavering commitment to ethical AI.',
  },
];

const timeline = [
  {
    year: '2021',
    milestone:
      'Mentalyc founded by Maria and Georgi with a mission to reduce therapist burnout through AI.',
  },
  {
    year: '2022',
    milestone:
      'Accepted into Berkeley SkyDeck and Entrepreneur First accelerator programs. Launched first AI note-taking beta.',
  },
  {
    year: '2023',
    milestone:
      'Reached 5,000 therapists. Achieved HIPAA compliance and SOC 2 Type II certification. Launched AI Treatment Planner.',
  },
  {
    year: '2024',
    milestone:
      'Surpassed 20,000 therapists. Launched Alliance Genie™ therapeutic alliance analytics and AI Progress Tracker.',
  },
  {
    year: '2025',
    milestone:
      'Trusted by 30,000+ mental health professionals. Expanded to group practices with team management and PHIPA certification for Canadian practitioners.',
  },
];

const partners = [
  {
    name: 'MyOutcomes',
    description: 'Clinical outcomes measurement partnership for evidence-based therapy insights.',
  },
  {
    name: 'Berkeley SkyDeck',
    description: 'UC Berkeley\'s premier startup accelerator supporting Mentalyc\'s growth.',
  },
  {
    name: 'Entrepreneur First',
    description: 'Global talent investor that backed Mentalyc from its earliest days.',
  },
];

export default function About() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Behind Mentalyc
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            A team passionate about the health of healers doing the hard work of
            psychotherapy and counselling.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                Our Vision
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-4">
                More effective and efficient therapy
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Truly measurable, data-driven, and insightful.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <span className="uppercase text-sm tracking-wide text-[#4d65ff] font-semibold">
                Our Mission
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-4">
                Clinical Intelligence for therapists
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To turn AI-generated notes into Clinical Intelligence that helps
                therapists grow, deepen therapeutic relationships, and achieve
                outcomes AI alone never could.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide everything we build."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-[#4d65ff]/10 flex items-center justify-center mb-4">
                  <span className="text-[#4d65ff] font-bold text-lg">
                    {value.title[0]}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading
            title="Our Founder Story"
            className="mb-12"
          />
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-gray-100 shadow-sm">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Mentalyc was born from a deeply personal insight. Maria, a
              psychologist, and Georgi, a technologist, saw firsthand how
              therapists were drowning in paperwork — spending more time
              documenting sessions than being present with clients.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              They knew that the administrative burden was not just an
              inconvenience — it was contributing to therapist burnout, reducing
              the quality of care, and driving talented clinicians out of the
              profession.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Together, they built Mentalyc to solve this problem at its root:
              not just automating notes, but turning clinical documentation into
              a source of intelligence that makes therapy more effective, more
              measurable, and more rewarding for both therapists and their
              clients.
            </p>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading
            title="Our Journey"
            subtitle="Key milestones in Mentalyc's growth."
            className="mb-16"
          />
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gray-200" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className="relative flex gap-6 md:gap-8">
                  <div className="relative z-10 flex-shrink-0 w-12 md:w-16 h-12 md:h-16 rounded-full bg-[#4d65ff] flex items-center justify-center">
                    <span className="text-white font-bold text-sm md:text-base">
                      {item.year}
                    </span>
                  </div>
                  <div className="pt-2 md:pt-4">
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {item.milestone}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Our Partners"
            subtitle="Working alongside leaders in clinical outcomes, innovation, and entrepreneurship."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partners.map((partner, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center"
              >
                <h3 className="text-xl font-bold mb-3">{partner.name}</h3>
                <p className="text-gray-600">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}
