import Button from '../ui/Button';

export default function MembershipCTA() {
  const handleNav = (href: string) => { window.location.hash = href; };

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Join the Community?
        </h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Whether you&apos;re picking up a paddle for the first time or you&apos;re a seasoned player, 
          PicklePal welcomes you. Become a member today and be part of something bigger than the game.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-left">
            <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-white mb-1">Play & Compete</h3>
            <p className="text-white/60 text-sm">Access to all tournaments, leagues, and open play sessions.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-left">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="font-semibold text-white mb-1">Learn & Grow</h3>
            <p className="text-white/60 text-sm">Free clinics, coaching sessions, and skill-building workshops.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-left">
            <div className="w-10 h-10 bg-charity/20 rounded-lg flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-charity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-white mb-1">Give Back</h3>
            <p className="text-white/60 text-sm">Every membership supports local charities and community programs.</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" variant="secondary" onClick={() => handleNav('/contact')}>
            Become a Member
          </Button>
          <Button size="lg" variant="outline" onClick={() => handleNav('/contact')} className="border-white/30 text-white hover:bg-white hover:text-primary">
            Make a Donation
          </Button>
        </div>
      </div>
    </section>
  );
}
