import Button from '../ui/Button';

const plans = [
  {
    name: 'Individual',
    price: '$15',
    period: '/month',
    description: 'Perfect for solo players who want to join the community.',
    features: [
      'Open play access',
      'Tournament eligibility',
      '10% shop discount',
      'Club newsletter',
    ],
    popular: false,
  },
  {
    name: 'Family',
    price: '$35',
    period: '/month',
    description: 'Great for families. Includes up to 4 members.',
    features: [
      'All Individual benefits',
      'Up to 4 family members',
      'Priority tournament registration',
      'Free beginner clinics',
      '15% shop discount',
    ],
    popular: true,
  },
  {
    name: 'Supporter',
    price: '$50+',
    period: '/month',
    description: 'For those who want to play and give back at a higher level.',
    features: [
      'All Family benefits',
      'Name in club sponsors',
      'Exclusive events access',
      'Charity voting rights',
      '20% shop discount',
      'Annual Impact Report',
    ],
    popular: false,
  },
];

export default function MembershipInfo() {
  const handleNav = (href: string) => { window.location.hash = href; };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Join Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text mt-3 mb-4">Membership Plans</h2>
          <p className="text-text-muted max-w-xl mx-auto">
            Choose the plan that fits you best. Every membership directly supports our charity initiatives.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-surface rounded-2xl border-2 p-8 flex flex-col ${
                plan.popular ? 'border-primary shadow-lg shadow-primary/10' : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-text mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-text">{plan.price}</span>
                  <span className="text-text-muted text-sm">{plan.period}</span>
                </div>
                <p className="text-text-muted text-sm mt-3">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
                onClick={() => handleNav('/contact')}
              >
                {plan.name === 'Supporter' ? 'Become a Supporter' : `Join ${plan.name}`}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-text-muted text-sm">
            All memberships are month-to-month with no long-term commitment. 
            <br />Need a different option? <a href="mailto:hello@picklepal.club" className="text-primary hover:underline">Contact us</a> about scholarship memberships.
          </p>
        </div>
      </div>
    </section>
  );
}
