'use client';

import Link from 'next/link';
import { CubeType, InspectionTime } from '@/types';
import { CUBE_TYPES, INSPECTION_TIMES } from '@/lib/constants';
import { Select } from '@/components/ui/Select';

interface NavbarProps {
  cubeType: CubeType;
  onCubeTypeChange: (type: CubeType) => void;
  inspectionTime: InspectionTime;
  onInspectionTimeChange: (time: InspectionTime) => void;
}

export function Navbar({ cubeType, onCubeTypeChange, inspectionTime, onInspectionTimeChange }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-border" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-white font-semibold text-lg tracking-tight hover:opacity-80 transition-opacity">
            SpeedCube
          </Link>
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/" className="text-text-secondary hover:text-white text-sm transition-colors">Timer</Link>
            <Link href="/history" className="text-text-secondary hover:text-white text-sm transition-colors">History</Link>
            <Link href="/stats" className="text-text-secondary hover:text-white text-sm transition-colors">Stats</Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select
            options={CUBE_TYPES.map((c) => ({ value: c.value, label: c.label }))}
            value={cubeType}
            onChange={(v) => onCubeTypeChange(v as CubeType)}
            aria-label="Select cube type"
          />
          <Select
            options={INSPECTION_TIMES.map((i) => ({ value: String(i.value), label: i.label }))}
            value={String(inspectionTime)}
            onChange={(v) => onInspectionTimeChange(Number(v) as InspectionTime)}
            aria-label="Select inspection time"
          />
        </div>
      </div>
    </nav>
  );
}
