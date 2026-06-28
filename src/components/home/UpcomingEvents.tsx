import { tournaments } from '../../data/tournaments';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function UpcomingEvents() {
  const upcoming = tournaments.filter((t) => t.type === 'upcoming');
  const handleNav = (href: string) => { window.location.hash = href; };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get Ready</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text mt-3 mb-4">Upcoming Tournaments & Events</h2>
          <p className="text-text-muted max-w-xl mx-auto">
            Mark your calendars and grab your paddle. All levels welcome — from first-timers to seasoned pros.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcoming.map((tournament) => (
            <Card key={tournament.id} padding="lg" hover>
              {/* Date badge */}
              <div className="inline-flex items-center gap-2 bg-primary-light text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {tournament.date}
              </div>

              <h3 className="text-xl font-bold text-text mb-2">{tournament.name}</h3>
              <div className="flex items-center gap-1.5 text-text-muted text-sm mb-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {tournament.location}
              </div>
              <p className="text-text-muted text-sm leading-relaxed mb-6">
                {tournament.description}
              </p>
              <Button size="sm" variant="primary" onClick={() => handleNav('/tournaments')}>
                Register Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" onClick={() => handleNav('/tournaments')}>
            View All Tournaments
          </Button>
        </div>
      </div>
    </section>
  );
}
