import UpcomingTournaments from '../components/tournaments/UpcomingTournaments';
import PastResults from '../components/tournaments/PastResults';
import RankingsTable from '../components/tournaments/RankingsTable';

export default function Tournaments() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Tournaments & Results</h1>
            <p className="text-white/80 text-lg">
              Compete, connect, and contribute. All skill levels welcome.
            </p>
          </div>
        </div>
      </section>
      <UpcomingTournaments />
      <PastResults />
      <RankingsTable />
    </>
  );
}
