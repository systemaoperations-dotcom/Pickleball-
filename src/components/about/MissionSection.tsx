import Button from '../ui/Button';

export default function MissionSection() {
  const handleNav = (href: string) => { window.location.hash = href; };

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Mission</span>
            <h2 className="text-3xl md:text-4xl font-bold text-text mt-3 mb-6">
              Play. Connect. Give Back.
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              Our mission is simple: use the sport of pickleball to build community connections and raise 
              funds for local causes. We believe that sport has the power to bring people together across 
              age, background, and skill level — and that every game can make a difference.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-text">Inclusive Community</h3>
                  <p className="text-text-muted text-sm">Everyone is welcome regardless of age, skill level, or background.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent-light rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-text">Active Lifestyle</h3>
                  <p className="text-text-muted text-sm">Promoting health, wellness, and fun through regular play and events.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-charity-light rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-charity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-text">Charity Impact</h3>
                  <p className="text-text-muted text-sm">Every event and membership directly supports local charitable causes.</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button onClick={() => handleNav('/contact')}>
                Support Our Mission
              </Button>
            </div>
          </div>

          {/* Stats visual */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: '$85K+', label: 'Raised for Charity', color: 'from-charity to-rose-500' },
              { number: '500+', label: 'Active Members', color: 'from-primary to-blue-500' },
              { number: '24+', label: 'Tournaments Held', color: 'from-accent to-emerald-500' },
              { number: '12', label: 'Community Partners', color: 'from-secondary to-amber-500' },
            ].map((stat) => (
              <div key={stat.label} className={`bg-gradient-to-br ${stat.color} rounded-xl p-6 text-white`}>
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.number}</div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
