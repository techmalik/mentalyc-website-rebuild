import { cn } from '@/lib/utils';
import Button from './Button';

export default function CTASection({
  heading = 'You Already Do Strong Clinical Work. Mentalyc Helps You Unlock It.',
  subtext = 'Join 30,000 of therapists using Mentalyc to reduce documentation stress, strengthen alliance, and track real progress — all from the session itself.',
  buttonText = 'Try Mentalyc for Free',
  buttonHref = 'https://www.app.mentalyc.com/register',
  className,
}) {
  return (
    <section
      className={cn(
        'py-20 px-6 text-center bg-gray-50',
        className
      )}
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          {heading}
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          {subtext}
        </p>
        <Button variant="primary" href={buttonHref}>
          {buttonText}
        </Button>
        <p className="text-sm text-gray-500 mt-4">
          14 days free. No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
