import { playerRankings } from '../../data/tournaments';
import Card from '../ui/Card';

export default function RankingsTable() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-text mb-4">Player Rankings</h2>
        <p className="text-text-muted mb-8 max-w-xl">
          Club rankings based on tournament performance. Updated after each sanctioned event.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full bg-surface rounded-xl border border-border overflow-hidden">
            <thead>
              <tr className="bg-surface-alt border-b border-border">
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Rank</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-text">Player</th>
                <th className="text-center px-6 py-4 text-sm font-semibold text-text">Rating</th>
                <th className="text-center px-6 py-4 text-sm font-semibold text-text">Matches</th>
                <th className="text-center px-6 py-4 text-sm font-semibold text-text">Win Rate</th>
              </tr>
            </thead>
            <tbody>
              {playerRankings.map((player) => (
                <tr key={player.rank} className="border-b border-border last:border-0 hover:bg-surface-alt/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                      player.rank <= 3 ? 'bg-primary-light text-primary' : 'bg-surface-alt text-text-muted'
                    }`}>
                      {player.rank}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-text">{player.name}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-semibold text-text">{player.rating}</span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-text-muted">{player.matchesPlayed}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-semibold text-accent">{player.winRate}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-text-muted text-xs mt-4 text-center">
          Rankings are updated after each club-sanctioned tournament. Ratings use the official DUPR system.
        </p>
      </div>
    </section>
  );
}
