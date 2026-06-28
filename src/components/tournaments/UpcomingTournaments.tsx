import { tournaments } from '../../data/tournaments';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function UpcomingTournaments() {
  const upcoming = tournaments.filter((t) => t.type === 'upcoming');
  const handleNav = (href: string) => { window.location.hash = href; };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-text mb-8">Upcoming Tournaments</h2>
        <div className="space-y-6">
          {upcoming.map((tournament) => (
            <Card key={tournament.id} padding="lg" hover>
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Date column */}
                <div className="flex-shrink-0 w-20 h-20 bg-primary-light rounded-xl flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-primary">
                    {tournament.date.split(' ')[0]}
                  </span>
                  <span className="text-xs text-primary font-medium">
                    {tournament.date.split(' ')[1]?.replace(',', '')}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-text mb-1">{tournament.name}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-text-muted mb-2">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {tournament.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {tournament.location}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed">{tournament.description}</p>
                </div>

                {/* CTA */}
                <div className="flex-shrink-0">
                  <Button size="md" onClick={() => handleNav('/contact')}>
                    Register
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
