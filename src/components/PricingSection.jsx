import { useState } from 'react';
import { cn } from '@/lib/utils';
import Button from './Button';

const soloPlans = {
  monthly: [
    {
      name: 'Mini',
      price: '$19.99',
      period: '/mo',
      notes: '10 notes/month',
      features: [
        'AI-generated progress notes',
        'HIPAA-compliant platform',
        'Multiple note formats',
        'Session audio recording',
      ],
    },
    {
      name: 'Basic',
      price: '$39.99',
      period: '/mo',
      notes: '30 notes/month',
      features: [
        'Everything in Mini',
        'Treatment plan suggestions',
        'Custom templates',
        'Priority email support',
      ],
    },
    {
      name: 'Pro',
      price: '$69.99',
      period: '/mo',
      notes: '60 notes/month',
      popular: true,
      features: [
        'Everything in Basic',
        'Outcome tracking & analytics',
        'Risk assessment alerts',
        'Supervision-ready reports',
        'Priority support',
      ],
    },
    {
      name: 'Super',
      price: '$119.99',
      period: '/mo',
      notes: 'Unlimited notes',
      features: [
        'Everything in Pro',
        'Unlimited notes',
        'Advanced analytics',
        'Dedicated account manager',
        'Custom integrations',
      ],
    },
  ],
  annual: [
    {
      name: 'Mini',
      price: '$14.99',
      period: '/mo',
      notes: '10 notes/month',
      features: [
        'AI-generated progress notes',
        'HIPAA-compliant platform',
        'Multiple note formats',
        'Session audio recording',
      ],
    },
    {
      name: 'Basic',
      price: '$29.99',
      period: '/mo',
      notes: '30 notes/month',
      features: [
        'Everything in Mini',
        'Treatment plan suggestions',
        'Custom templates',
        'Priority email support',
      ],
    },
    {
      name: 'Pro',
      price: '$59.99',
      period: '/mo',
      notes: '60 notes/month',
      popular: true,
      features: [
        'Everything in Basic',
        'Outcome tracking & analytics',
        'Risk assessment alerts',
        'Supervision-ready reports',
        'Priority support',
      ],
    },
    {
      name: 'Super',
      price: '$99.99',
      period: '/mo',
      notes: 'Unlimited notes',
      features: [
        'Everything in Pro',
        'Unlimited notes',
        'Advanced analytics',
        'Dedicated account manager',
        'Custom integrations',
      ],
    },
  ],
};

const teamPlan = {
  monthly: {
    name: 'Team',
    price: '$59.99',
    period: '/seat/mo',
    notes: 'Unlimited notes per seat',
    features: [
      'Everything in Super',
      'Centralized admin dashboard',
      'Team analytics & reporting',
      'Bulk user management',
      'Dedicated account manager',
      'Custom onboarding',
    ],
  },
  annual: {
    name: 'Team',
    price: '$49.99',
    period: '/seat/mo',
    notes: 'Unlimited notes per seat',
    features: [
      'Everything in Super',
      'Centralized admin dashboard',
      'Team analytics & reporting',
      'Bulk user management',
      'Dedicated account manager',
      'Custom onboarding',
    ],
  },
};

function PlanCard({ plan }) {
  const isPopular = plan.popular;

  return (
    <div
      className={cn(
        'relative bg-white rounded-2xl p-6 shadow-sm border flex flex-col',
        isPopular
          ? 'border-[#4d65ff] border-2 shadow-md'
          : 'border-gray-200'
      )}
    >
      {isPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4d65ff] text-white text-xs font-semibold px-3 py-1 rounded-full">
          Popular
        </span>
      )}

      <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
      <p className="text-sm text-gray-500 mb-4">{plan.notes}</p>

      <div className="mb-6">
        <span className="text-4xl font-bold">{plan.price}</span>
        <span className="text-gray-500 text-sm">{plan.period}</span>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
            <svg
              className="w-5 h-5 text-[#4d65ff] flex-shrink-0 mt-0.5"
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
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={isPopular ? 'primary' : 'outline'}
        href="https://www.app.mentalyc.com/register"
        className="w-full justify-center"
      >
        Get Started
      </Button>
    </div>
  );
}

export default function PricingSection({ className }) {
  const [billing, setBilling] = useState('annual');
  const [tab, setTab] = useState('solo');

  const plans =
    tab === 'solo' ? soloPlans[billing] : [teamPlan[billing]];

  return (
    <section className={cn('py-20 px-6', className)}>
      <div className="max-w-6xl mx-auto">
        {/* Billing toggle */}
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setBilling('monthly')}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer',
                billing === 'monthly'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('annual')}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer',
                billing === 'annual'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              )}
            >
              Annual{' '}
              <span className="text-[#4d65ff] text-xs font-semibold">
                (Save up to USD 240)
              </span>
            </button>
          </div>
        </div>

        {/* Practice type tabs */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button
            onClick={() => setTab('solo')}
            className={cn(
              'px-6 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer',
              tab === 'solo'
                ? 'bg-black text-white border-black'
                : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
            )}
          >
            Solo Practice
          </button>
          <button
            onClick={() => setTab('team')}
            className={cn(
              'px-6 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer',
              tab === 'team'
                ? 'bg-black text-white border-black'
                : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
            )}
          >
            Group Practice
          </button>
        </div>

        {/* Plan cards */}
        <div
          className={cn(
            'grid gap-6',
            tab === 'solo'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 max-w-md mx-auto'
          )}
        >
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
