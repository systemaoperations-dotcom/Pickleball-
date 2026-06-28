export default function CommunityImpact() {
  const impacts = [
    {
      amount: '$35,000',
      title: 'Youth Sports Programs',
      description: 'Funding equipment, scholarships, and facilities for under-resourced youth sports organizations.',
    },
    {
      amount: '$22,000',
      title: 'Local Food Banks',
      description: 'Supporting community food security through donations and food drive events at our tournaments.',
    },
    {
      amount: '$18,000',
      title: 'Senior Wellness',
      description: 'Free pickleball clinics and equipment for senior centers, promoting active aging.',
    },
    {
      amount: '$10,000+',
      title: 'Community Grants',
      description: 'Micro-grants to local nonprofits and community projects identified by our members.',
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Making a Difference</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text mt-3 mb-4">Community Impact</h2>
          <p className="text-text-muted max-w-xl mx-auto">
            Every serve, every rally, every tournament — here&apos;s how your participation makes a real difference.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((impact) => (
            <div key={impact.title} className="text-center p-6 bg-surface-alt rounded-xl border border-border">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-3">{impact.amount}</div>
              <h3 className="font-semibold text-text mb-2">{impact.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{impact.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl font-bold text-text mb-4">Our Pledge</h3>
          <p className="text-text-muted max-w-2xl mx-auto leading-relaxed">
            PicklePal commits to donating at least 60% of all tournament registration fees and 
            membership dues to charitable causes. Our annual Charity Classic tournament donates 
            100% of proceeds. We publish an annual impact report so you can see exactly where 
            every dollar goes.
          </p>
        </div>
      </div>
    </section>
  );
}
