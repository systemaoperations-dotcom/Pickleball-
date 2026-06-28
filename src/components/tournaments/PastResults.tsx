import { useState } from 'react';
import { tournaments } from '../../data/tournaments';

export default function PastResults() {
  const past = tournaments.filter((t) => t.type === 'past');
  const [selected, setSelected] = useState(past[0]?.id);

  const selectedTournament = past.find((t) => t.id === selected);

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-text mb-4">Past Tournament Results</h2>
        <p className="text-text-muted mb-8 max-w-xl">
          Select a tournament to view full results and division winners.
        </p>

        {/* Tournament selector */}
        <div className="flex flex-wrap gap-3 mb-8">
          {past.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selected === t.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface text-text-muted border border-border hover:border-primary hover:text-primary'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Results */}
        {selectedTournament && (
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-bold text-text">{selectedTournament.name}</h3>
              <p className="text-text-muted text-sm">{selectedTournament.date} &middot; {selectedTournament.location}</p>
              <p className="text-text-muted text-sm mt-2">{selectedTournament.description}</p>
            </div>

            {selectedTournament.results && selectedTournament.results.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full bg-surface rounded-xl border border-border overflow-hidden">
                  <thead>
                    <tr className="bg-surface-alt border-b border-border">
                      <th className="text-left px-6 py-4 text-sm font-semibold text-text">Division</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-text">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-yellow-500" />
                          Gold
                        </span>
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-text">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-gray-400" />
                          Silver
                        </span>
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-text">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-700" />
                          Bronze
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedTournament.results.map((result, idx) => (
                      <tr key={idx} className="border-b border-border last:border-0 hover:bg-surface-alt/50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-text">{result.division}</td>
                        <td className="px-6 py-4 text-sm text-text-muted">{result.gold}</td>
                        <td className="px-6 py-4 text-sm text-text-muted">{result.silver}</td>
                        <td className="px-6 py-4 text-sm text-text-muted">{result.bronze}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="bg-surface rounded-xl border border-border p-8 text-center">
                <p className="text-text-muted">Results coming soon.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
