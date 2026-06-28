import Button from '../ui/Button';

export default function HeroSection() {
  const handleNav = (href: string) => {
    window.location.hash = href;
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-blue-900">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Community. Sport. Charity.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Where the{' '}
            <span className="text-secondary">Community</span>
            {' '}Meets the{' '}
            <span className="text-accent">Court</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-xl mb-10 leading-relaxed">
            PicklePal is a community-driven charity pickleball club bringing people together through sport, 
            friendly competition, and a shared mission to make a difference. Whether you&apos;re a beginner 
            or a pro, there&apos;s a place for you here.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="secondary" onClick={() => handleNav('/contact')}>
              Join Our Club
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleNav('/about')} className="border-white/30 text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/10">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">500+</div>
              <div className="text-white/60 text-sm mt-1">Active Members</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">$85K+</div>
              <div className="text-white/60 text-sm mt-1">Charity Raised</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">24+</div>
              <div className="text-white/60 text-sm mt-1">Tournaments</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
