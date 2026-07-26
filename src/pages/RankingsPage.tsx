import SkeletonBanner from '../components/ui/SkeletonBanner'
import { sampleRankings } from '../data/rankings'

const columns = ['Rank', 'Name', 'Department', 'Modules Completed', 'Points', 'Streak']

const rankStyles: Record<number, string> = {
  1: 'text-accent-orange',
  2: 'text-slate-300',
  3: 'text-amber-600',
}

export default function RankingsPage() {
  return (
    <div>
      <SkeletonBanner title="Sample employee data for UI review — not connected to live progress yet." />

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">Rankings</h1>
        <p className="mt-2 text-slate-400">
          See how teammates progress through training modules.
        </p>
      </header>

      <div className="overflow-hidden rounded-2xl border border-brand-700 bg-brand-900/60">
        <div className="border-b border-brand-700 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-white">Leaderboard</h2>
            <div className="flex gap-2">
              <button className="rounded-lg border border-brand-600 bg-brand-800 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-brand-500">
                This Week
              </button>
              <button className="rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1.5 text-xs text-accent-cyan">
                All Time
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-brand-700 text-left text-xs uppercase tracking-wide text-slate-400">
                {columns.map((column) => (
                  <th key={column} className="px-6 py-4 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sampleRankings.map((entry) => (
                <tr
                  key={entry.name}
                  className="border-b border-brand-700/60 transition-colors last:border-0 hover:bg-brand-800/40"
                >
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-800 text-xs font-bold ${rankStyles[entry.rank] ?? 'text-slate-400'}`}
                    >
                      {entry.rank}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{entry.name}</td>
                  <td className="px-6 py-4 text-slate-300">{entry.department}</td>
                  <td className="px-6 py-4 text-slate-300">{entry.modulesCompleted}</td>
                  <td className="px-6 py-4 font-semibold text-accent-green">
                    {entry.points.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent-orange/10 px-2.5 py-1 text-xs font-semibold text-accent-orange">
                      🔥 {entry.streak}d
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
