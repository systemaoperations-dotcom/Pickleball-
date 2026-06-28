import Button from '../ui/Button';

export default function ClubIntro() {
  const handleNav = (href: string) => {
    window.location.hash = href;
  };

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                </div>
                <p className="text-text-muted text-sm">Club Photo Coming Soon</p>
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-surface rounded-xl shadow-lg p-5 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-accent font-bold text-lg">24</span>
                </div>
                <div>
                  <p className="font-semibold text-text text-sm">Tournaments</p>
                  <p className="text-text-muted text-xs">and counting!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Welcome to PicklePal</span>
            <h2 className="text-3xl md:text-4xl font-bold text-text mt-3 mb-6">
              More Than Just a Game
            </h2>
            <p className="text-text-muted leading-relaxed mb-6">
              PicklePal began in 2021 with a simple idea: bring people together through pickleball 
              while giving back to the community. What started as a small group of friends playing 
              at a local park has grown into one of the region&apos;s most active charity sports clubs.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              We host regular tournaments, social events, beginner clinics, and charity fundraisers — 
              all centered around the fastest-growing sport in America. Every match you play and 
              every event you join helps us support local causes.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => handleNav('/about')}>
                Our Story
              </Button>
              <Button variant="outline" onClick={() => handleNav('/contact')}>
                Get Involved
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
