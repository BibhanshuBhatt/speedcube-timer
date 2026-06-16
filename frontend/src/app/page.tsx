'use client';

import { useState, useCallback } from 'react';
import { SolveStatus, CubeType, InspectionTime } from '@/types';
import { DEFAULT_SESSION_NAME } from '@/lib/constants';
import { useTimer } from '@/hooks/useTimer';
import { useScramble } from '@/hooks/useScramble';
import { useKeyboard } from '@/hooks/useKeyboard';
import { useSolves } from '@/hooks/useSolves';
import { useStats } from '@/hooks/useStats';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Sidebar } from '@/components/layout/Sidebar';
import { Timer } from '@/components/timer/Timer';
import { TimerControls } from '@/components/timer/TimerControls';
import { GlowEffect } from '@/components/timer/GlowEffect';
import { InspectionTimer } from '@/components/timer/InspectionTimer';
import { ScrambleDisplay } from '@/components/scramble/ScrambleDisplay';
import { LiveStats } from '@/components/stats/LiveStats';
import { SolveComparisonDisplay } from '@/components/stats/SolveComparison';
import { SolveHistory } from '@/components/history/SolveHistory';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const [inspectionTime, setInspectionTime] = useState<InspectionTime>(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentSession] = useState(DEFAULT_SESSION_NAME);

  const { solves, addSolve, updateSolve, deleteSolve, toggleFavorite } = useSolves();
  const { scramble, nextScramble, cubeType, setCubeType } = useScramble('3x3');
  const { stats, comparison } = useStats(solves);

  const handleSolveComplete = useCallback(
    (time: number, status: SolveStatus) => {
      addSolve(time, scramble, cubeType, status, currentSession);
      nextScramble();
    },
    [addSolve, scramble, cubeType, currentSession, nextScramble]
  );

  const { time, timerState, inspectionCountdown, handleKeyDown, handleKeyUp } = useTimer({
    inspectionTime,
    onSolveComplete: handleSolveComplete,
  });

  const keyboardEnabled = !sidebarOpen;
  useKeyboard({ onKeyDown: handleKeyDown, onKeyUp: handleKeyUp, enabled: keyboardEnabled });

  const handleCubeTypeChange = useCallback(
    (type: CubeType) => {
      setCubeType(type);
    },
    [setCubeType]
  );

  const handleReplayScramble = useCallback(
    (_scramble: string) => {
      // The scramble is already displayed in the solve row
    },
    []
  );

  return (
    <>
      <GlowEffect isActive={timerState === 'running'} />

      <Navbar
        cubeType={cubeType}
        onCubeTypeChange={handleCubeTypeChange}
        inspectionTime={inspectionTime}
        onInspectionTimeChange={setInspectionTime}
      />

      <main className="flex-1 flex flex-col pt-14">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6">
          <ScrambleDisplay scramble={scramble} cubeType={cubeType} />

          {timerState === 'inspecting' && (
            <InspectionTimer countdown={inspectionCountdown} total={inspectionTime} />
          )}

          <TimerControls onKeyDown={handleKeyDown} onKeyUp={handleKeyUp}>
            <Timer time={time} timerState={timerState} inspectionCountdown={inspectionCountdown} />
          </TimerControls>

          <SolveComparisonDisplay comparison={comparison} />
          <LiveStats stats={stats} />
        </div>

        <div className="flex justify-center pb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle solve history"
          >
            {sidebarOpen ? 'Hide History' : `History (${solves.length})`}
          </Button>
        </div>
      </main>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)}>
        <SolveHistory
          solves={solves}
          onUpdateStatus={(id, status) => updateSolve(id, { status })}
          onToggleFavorite={toggleFavorite}
          onDelete={deleteSolve}
          onUpdateNotes={(id, notes) => updateSolve(id, { notes })}
          onReplayScramble={handleReplayScramble}
        />
      </Sidebar>

      <Footer />
    </>
  );
}
