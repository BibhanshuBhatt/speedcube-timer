'use client';

import { useState, useCallback } from 'react';
import { SolveStatus } from '@/types';
import { DEFAULT_SESSION_NAME } from '@/lib/constants';
import { useSolves } from '@/hooks/useSolves';
import { useStats } from '@/hooks/useStats';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SolveHistory } from '@/components/history/SolveHistory';
import { SessionSelector } from '@/components/history/SessionSelector';
import { LiveStats } from '@/components/stats/LiveStats';
import { Button } from '@/components/ui/Button';

export default function HistoryPage() {
  const [sessions, setSessions] = useState([DEFAULT_SESSION_NAME]);
  const [currentSession, setCurrentSession] = useState(DEFAULT_SESSION_NAME);
  const { solves, updateSolve, deleteSolve, toggleFavorite, clearSession } = useSolves();
  const { stats } = useStats(solves);

  const handleCreateSession = useCallback((name: string) => {
    setSessions((prev) => [...prev, name]);
    setCurrentSession(name);
  }, []);

  const handleDeleteSession = useCallback(
    (session: string) => {
      setSessions((prev) => prev.filter((s) => s !== session));
      if (currentSession === session) {
        setCurrentSession(sessions[0] === session ? sessions[1] || DEFAULT_SESSION_NAME : sessions[0]);
      }
    },
    [currentSession, sessions]
  );

  return (
    <>
      <Navbar
        cubeType="3x3"
        onCubeTypeChange={() => {}}
        inspectionTime={0}
        onInspectionTimeChange={() => {}}
      />

      <main className="flex-1 pt-14">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Solve History</h1>
            <p className="text-text-secondary text-sm">Review, edit, and manage your solves across sessions.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <aside className="lg:col-span-1">
              <div className="bg-surface border border-border rounded-card p-4 space-y-4">
                <SessionSelector
                  sessions={sessions}
                  currentSession={currentSession}
                  onSelectSession={setCurrentSession}
                  onCreateSession={handleCreateSession}
                  onDeleteSession={handleDeleteSession}
                />
                <div className="border-t border-border pt-3">
                  <Button variant="danger" size="sm" onClick={clearSession} className="w-full">
                    Clear Session
                  </Button>
                </div>
              </div>
            </aside>

            <section className="lg:col-span-3 space-y-6">
              <LiveStats stats={stats} />
              <div className="bg-surface border border-border rounded-card overflow-hidden">
                <SolveHistory
                  solves={solves}
                  onUpdateStatus={(id, status) => updateSolve(id, { status })}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deleteSolve}
                  onUpdateNotes={(id, notes) => updateSolve(id, { notes })}
                  onReplayScramble={() => {}}
                />
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
