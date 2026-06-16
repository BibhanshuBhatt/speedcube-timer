'use client';

import { useSolves } from '@/hooks/useSolves';
import { useStats } from '@/hooks/useStats';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LiveStats } from '@/components/stats/LiveStats';
import { SolveGraph } from '@/components/graphs/SolveGraph';

export default function StatsPage() {
  const { solves } = useSolves();
  const { stats } = useStats(solves);

  return (
    <>
      <Navbar
        cubeType="3x3"
        onCubeTypeChange={() => {}}
        inspectionTime={0}
        onInspectionTimeChange={() => {}}
      />

      <main className="flex-1 pt-14">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Statistics</h1>
            <p className="text-text-secondary text-sm">Visualize your progress with interactive charts and detailed stats.</p>
          </header>

          <section className="mb-8" aria-label="Summary statistics">
            <LiveStats stats={stats} />
          </section>

          <section className="space-y-8">
            <article className="bg-surface border border-border rounded-card p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Solve Time Trends</h2>
              <p className="text-text-secondary text-sm mb-4">
                Track your solve times, ao5, and ao12 trends over time.
              </p>
              <SolveGraph solves={solves} />
            </article>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <article className="bg-surface border border-border rounded-card p-5">
                <h3 className="text-sm font-medium text-text-secondary mb-1">Total Solves</h3>
                <p className="text-3xl font-bold font-mono tabular-nums text-white">{stats.solveCount}</p>
              </article>
              <article className="bg-surface border border-border rounded-card p-5">
                <h3 className="text-sm font-medium text-text-secondary mb-1">Personal Best</h3>
                <p className="text-3xl font-bold font-mono tabular-nums text-accent">
                  {stats.best !== null ? `${(stats.best / 1000).toFixed(3)}s` : '-'}
                </p>
              </article>
              <article className="bg-surface border border-border rounded-card p-5">
                <h3 className="text-sm font-medium text-text-secondary mb-1">Session Average</h3>
                <p className="text-3xl font-bold font-mono tabular-nums text-white">
                  {stats.sessionAverage !== null ? `${(stats.sessionAverage / 1000).toFixed(3)}s` : '-'}
                </p>
              </article>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
