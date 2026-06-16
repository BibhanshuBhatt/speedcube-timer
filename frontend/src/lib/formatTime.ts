export function formatTime(ms: number | null): string {
  if (ms === null) return '-';
  if (ms === Infinity) return 'DNF';
  if (ms < 0) return '-';
  const totalSeconds = ms / 1000;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) {
    const secs = seconds.toFixed(3).padStart(6, '0');
    return `${minutes}:${secs}`;
  }
  return seconds.toFixed(3);
}

export function formatTimeWithStatus(ms: number | null, status: string): string {
  if (status === 'DNF') return 'DNF';
  const formatted = formatTime(ms);
  if (status === '+2') return `${formatted}+`;
  return formatted;
}

export function formatComparison(diffMs: number | null): string {
  if (diffMs === null) return '';
  const sign = diffMs >= 0 ? '+' : '';
  return `${sign}${(diffMs / 1000).toFixed(2)}s`;
}

export function parseTime(timeStr: string): number | null {
  if (!timeStr || timeStr === '-' || timeStr === 'DNF') return null;
  const cleaned = timeStr.replace('+', '');
  const parts = cleaned.split(':');
  if (parts.length === 2) {
    const minutes = parseInt(parts[0], 10);
    const seconds = parseFloat(parts[1]);
    return Math.round((minutes * 60 + seconds) * 1000);
  }
  return Math.round(parseFloat(cleaned) * 1000);
}
