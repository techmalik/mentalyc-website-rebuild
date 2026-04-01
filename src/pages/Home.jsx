import { useState } from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import TrustBar from '@/components/TrustBar';
import TestimonialCard from '@/components/TestimonialCard';
import ComplianceBadges from '@/components/ComplianceBadges';
import CTASection from '@/components/CTASection';
import PricingSection from '@/components/PricingSection';

const testimonials = [
  {
    name: 'Sasha Kendall',
    credential: 'LCSW',
    location: 'IN',
    image: 'https://cdn.prod.website-files.com/6810a225eff94391fb80e279/6920071e42d64ae99e2b497a_Sasha-Kendal.webp',
    quote: 'My notes get finished after every single session now because Mentalyc makes it so easy. I\'m not stressed out about notes and I feel like my notes are of much higher quality.',
  },
  {
    name: 'Ileana Oxley',
    credential: 'LMFT',
    location: 'FL',
    image: 'https://cdn.prod.website-files.com/6810a225eff94391fb80e279/692008485c5722ba60a4c5a5_Ileana-oxley.webp',
    quote: 'It takes me less than <strong>5 minutes to complete notes</strong> \u2026 it\'s a huge <strong>time saver</strong>, a huge stress reliever.',
  },
  {
    name: 'Kara-Myung Jin Purves',
    credential: 'LMFT',
    location: 'OH',
    image: 'https://cdn.prod.website-files.com/6810a225eff94391fb80e279/692961183dab9bbcdeeee13b_Kara-Myung-Jin-Purves.webp',
    quote: 'It immediately <strong>changed my quality of life, personally and professionally.</strong>',
  },
  {
    name: 'Dominique Walker',
    credential: 'LPC',
    location: 'TN',
    image: 'https://cdn.prod.website-files.com/6810a225eff94391fb80e279/692960f254ba1a16a9a55fd5_Dominique-Walker.webp',
    quote: 'If I were recommending this software to a colleague, I would tell them that it is the best thing that they could do for their practice.',
  },
  {
    name: 'Amber McKinney',
    credential: 'LCSW',
    location: 'CA',
    image: 'https://cdn.prod.website-files.com/6810a225eff94391fb80e279/692960d607f549f38e4b8f34_Amber-McKinney.webp',
    quote: 'For those who have hesitations \u2026 It is a lifesaver. It will change your life and you have more time to be present with your patients.',
  },
  {
    name: 'Stanley LeMelle',
    credential: 'LMFT',
    location: 'CA',
    image: 'https://cdn.prod.website-files.com/6810a225eff94391fb80e279/692006fb72dd04a861c58d05_Stanley-Lamelle.webp',
    quote: 'Do yourself a favor, <strong>make your life easier.</strong>',
  },
];

const outcomes = [
  {
    stat: '0 Note Backlog',
    description: 'AI Progress Notes completed after sessions, not after hours.',
  },
  {
    stat: '90% Less Time',
    description: 'Documentation reduced from ~45 minutes to less than 5 minutes per note.',
  },
  {
    stat: 'Pays for itself Day 1',
    description: 'Your time is valuable. Using Mentalyc for just one day pays for itself.',
  },
];

const howItWorksSteps = [
  {
    number: '1',
    title: 'Capture sessions your way',
    description: 'Telehealth or in-person, always with consent. Record, upload audio, dictate a quick recap, or write a short summary.',
  },
  {
    number: '2',
    title: 'Create your note',
    description: 'Choose your template and approach, then click once for a draft.',
  },
  {
    number: '3',
    title: 'Quick review, then done',
    description: 'Review and edit. Send it to your EHR in one click, or share a brief summary.',
  },
];

const ehrLogos = [
  { name: 'TherapyNotes', src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69303b913f6ff2f46ea8e311_Therapy%20notes.webp' },
  { name: 'SimplePractice', src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69303b90c69d40fdbb02261d_Simplepractice.webp' },
  { name: 'TheraNest', src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69303b90ba3af5423665f026_Theranest.webp' },
  { name: 'Valant', src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69303b90a9aacf0ebd3d1418_Valant.webp' },
  { name: 'ICA Notes', src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69303b9107b6f34c1ead00f8_ICA%20Notes.webp' },
  { name: 'And more', src: 'https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/69303da5985db33f52ea5d95_48a1f997814571ef46bb66be8ec6994d_and%20more.png' },
];

const comparisonRows = [
  {
    others: 'Notes live in isolation, session by session',
    mentalyc: 'Notes connect across sessions into one story',
  },
  {
    others: 'Built for general healthcare documentation',
    mentalyc: 'Clinically sound & compliant notes that justify care',
  },
  {
    others: 'Progress lives in memory',
    mentalyc: 'Progress and patterns become visible over time',
  },
  {
    others: 'Treatment plans drift as clients change',
    mentalyc: 'Treatment plans evolve with the work',
  },
  {
    others: 'Alliance reflection depends on recall',
    mentalyc: 'Alliance shifts are easier to notice',
  },
];

const builtAroundBlocks = [
  {
    title: 'Be present in the session.',
    description: 'With Mentalyc: your attention stays on the client \u2013 not on the notes. No more multitasking.',
  },
  {
    title: 'Your work, clearly documented.',
    description: 'Sessions become structured clinical notes that maintain your writing style.',
  },
  {
    title: 'Be ready for the next session.',
    description: "You don't have to remember everything. Before you meet again, you have a clear summary.",
  },
];

const supportFeatures = [
  {
    title: 'AI note taking for clinicians',
    description: 'Helps you turn the session into compliant clinical progress notes.',
  },
  {
    title: 'Treatment planning for therapists',
    description: 'Create a treatment plan in one click. Aligned with session content.',
  },
  {
    title: 'AI progress tracker over time',
    description: 'Makes it easier to notice patterns, track therapeutic progress.',
  },
  {
    title: 'Therapeutic Alliance Insights',
    description: 'Alliance Genie\u2122 offers another perspective to notice subtle shifts.',
  },
];

const securityPoints = [
  { title: 'Encrypted Data', description: 'Anonymized transcriptions. Fully encrypted data.' },
  { title: 'HIPAA, PHIPA, & SOC 2 compliant AI generated note', description: '' },
  { title: 'Custom BAA for your practice', description: '' },
  { title: 'Never train on data', description: 'Your data is yours. It\u2019s never used to train AI models.' },
  { title: 'No recordings stored', description: 'Session recordings are audio-only and are not kept after the note is created.' },
  { title: 'Informed Consent', description: 'Informed consent templates you can share with clients, ready to use.' },
];

const faqItems = [
  {
    question: 'How does Mentalyc create AI progress notes for therapists?',
    answer: 'Mentalyc listens to your session via secure recording or audio upload, then uses specialized clinical AI to generate a structured progress note in your preferred format. The note captures key themes, interventions, and clinical observations so you can review, edit, and finalize it in minutes.',
  },
  {
    question: 'Why do therapists choose Mentalyc as an AI note taker for therapist workflows?',
    answer: 'Therapists choose Mentalyc because it was built specifically for mental health professionals. Unlike generic transcription tools, Mentalyc understands clinical language, therapy modalities, and documentation requirements, producing notes that are compliant and clinically meaningful from the start.',
  },
  {
    question: 'What makes Mentalyc an AI clinical documentation software for therapists?',
    answer: 'Mentalyc goes beyond simple dictation by generating fully structured clinical notes, treatment plans, and progress tracking. It integrates with your existing EHR, supports multiple note formats, and ensures every document meets HIPAA and SOC 2 compliance standards.',
  },
  {
    question: 'How does Mentalyc support AI note taking for clinicians across practices?',
    answer: 'Whether you run a solo or group practice, Mentalyc scales with you. Group practices benefit from centralized admin dashboards, team analytics, and consistent documentation standards across all clinicians, while each therapist retains their individual writing style.',
  },
  {
    question: 'Why is Mentalyc considered advanced AI for therapists?',
    answer: 'Mentalyc uses purpose-built AI models trained on clinical documentation patterns. It tracks therapeutic alliance, monitors progress across sessions, and surfaces insights that help clinicians deliver better care \u2014 capabilities that go far beyond simple transcription.',
  },
  {
    question: 'How does Mentalyc help automate AI progress notes for therapy sessions?',
    answer: 'After each session, Mentalyc automatically generates a draft progress note based on the session content. You choose your preferred template and therapeutic approach, review the draft, make any edits, and send it directly to your EHR \u2014 the entire process takes under five minutes.',
  },
  {
    question: 'What does AI documentation and insights for therapists mean inside Mentalyc?',
    answer: 'Beyond note-writing, Mentalyc provides clinical insights such as progress tracking over time, therapeutic alliance monitoring through Alliance Genie\u2122, and pattern recognition across sessions. These tools help you see the bigger picture of each client\u2019s journey.',
  },
  {
    question: 'Why do clinicians consider Mentalyc the best AI medical scribe for clinicians?',
    answer: 'Clinicians value Mentalyc for its accuracy, compliance, and ease of use. It reduces documentation time by up to 90%, eliminates note backlogs, and produces notes that reflect genuine clinical work \u2014 all while maintaining the highest security and privacy standards.',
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
        <span className="text-base md:text-lg font-medium pr-4">{question}</span>
        <svg
          className={cn(
            'w-5 h-5 flex-shrink-0 text-gray-500 transition-transform duration-200',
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
        <div className="pb-5 pr-8">
          <p className="text-gray-600">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* ===================== 1. HERO SECTION ===================== */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight max-w-4xl mx-auto">
            AI clinical notes that reflect your work{' '}
            <span className="font-bold">and reveal what matters most</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-6">
            Create compliant notes and treatment plans fast. Track alliance, progress, and outcomes automatically &mdash; from every session.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button variant="primary" href="https://www.app.mentalyc.com/register">
              Try For Free
            </Button>
            <Button variant="outline" href="#how-it-works">
              See how it works
            </Button>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            15 free notes for 14 days. No credit card required
          </p>
          <div className="flex justify-center mt-6">
            <ComplianceBadges />
          </div>
          <div className="mt-12">
            <img
              src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/693045687ed239d07ab3d3e6_hero%20-%20progress%20note%20taker%20-%20V3%20(1).webp"
              alt="Mentalyc AI progress note taker screenshot"
              className="w-full max-w-5xl mx-auto rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ===================== 2. TRUST BAR ===================== */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <TrustBar />
        </div>
      </section>

      {/* ===================== 3. TESTIMONIALS ===================== */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            label="In The Therapist's Own Words"
            title="AI progress notes that help you get your time - and focus \u2013 back"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard
                key={t.name}
                image={t.image}
                name={t.name}
                credential={t.credential}
                location={t.location}
                quote={t.quote}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 4. OUTCOMES ===================== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {outcomes.map((o) => (
              <div key={o.stat}>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#4d65ff]">
                  {o.stat}
                </h3>
                <p className="text-gray-600 mt-3 max-w-xs mx-auto">{o.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 5. HOW IT WORKS ===================== */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="How it works" />
          <div className="mt-16 space-y-20">
            {howItWorksSteps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#4d65ff] text-white font-bold text-lg mb-4">
                    {step.number}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold">{step.title}</h3>
                  <p className="text-gray-600 mt-3 max-w-lg">{step.description}</p>
                </div>
                <div>
                  <img
                    src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/684fdd7c8704eac18e74fc1c_Session.png"
                    alt={`Step ${step.number}: ${step.title}`}
                    className="w-full rounded-xl shadow-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 6. EHR INTEGRATION ===================== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Made To Work With Your EHR
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            Move your AI therapy notes to your EHR in one click. Create AI progress notes in Mentalyc, then send them directly to the EHR you already use.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
            {ehrLogos.map((logo) => (
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                className="h-10 md:h-12 object-contain"
              />
            ))}
          </div>
          <div className="mt-8">
            <Button variant="ghost" href="/ehr-integration">
              Learn more &rarr;
            </Button>
          </div>
        </div>
      </section>

      {/* ===================== 7. MENTALYC VS OTHERS ===================== */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl mx-auto">
              Most tools treat{' '}
              <span className="text-gray-400">notes as documentation burden</span>.
              <br />
              Mentalyc treats{' '}
              <span className="text-[#4d65ff]">notes as clinical insights</span>.
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            {/* Header row */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-sm font-semibold text-gray-400 uppercase tracking-wide px-4">
                Other tools
              </div>
              <div className="text-sm font-semibold text-[#4d65ff] uppercase tracking-wide px-4">
                Mentalyc
              </div>
            </div>
            {/* Comparison rows */}
            {comparisonRows.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-2 gap-4 border-t border-gray-100 py-4"
              >
                <div className="text-gray-400 px-4">{row.others}</div>
                <div className="font-medium text-gray-900 px-4">{row.mentalyc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 8. BUILT AROUND THERAPY WORK ===================== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="AI assistant for real clinical work"
            subtitle="AI note taker for therapist that supports you before, during, and after each session"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {builtAroundBlocks.map((block) => (
              <div
                key={block.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <h3 className="text-xl font-bold mb-3">{block.title}</h3>
                <p className="text-gray-600">{block.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 9. SUPPORT FEATURES ===================== */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <img
                  src="https://cdn.prod.website-files.com/67fa49672e03c9c53244c591/6967d61cc888ca676282016c_zap%2C%20lightning%2C%20flash%2C%20thunder.svg"
                  alt=""
                  className="w-8 h-8 mb-4"
                />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 10. SECURITY ===================== */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Ethical AI therapy notes"
            subtitle="Built with the same care and responsibility you expect in clinical work"
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityPoints.map((point) => (
              <div
                key={point.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                {point.description && (
                  <p className="text-gray-600 text-sm">{point.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 11. FAQ ===================== */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Frequently Asked Questions" />
          <div className="mt-12 max-w-3xl mx-auto">
            {faqItems.map((item) => (
              <FAQItem key={item.question} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 12. PRICING ===================== */}
      <PricingSection />

      {/* ===================== 13. CTA ===================== */}
      <CTASection />
    </main>
  );
}
