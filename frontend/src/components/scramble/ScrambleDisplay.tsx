'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Tooltip } from '@/components/ui/Tooltip';

interface ScrambleDisplayProps {
  scramble: string;
  cubeType: string;
}

export function ScrambleDisplay({ scramble, cubeType }: ScrambleDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(scramble);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  }, [scramble]);

  const isMultiLine = scramble.includes('\n');

  return (
    <motion.div
      key={scramble}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="flex items-start justify-between gap-3 px-4">
        <div className="flex-1 min-w-0">
          <p className="text-text-tertiary text-xs mb-1.5 uppercase tracking-wider">{cubeType} Scramble</p>
          <p
            className={`font-mono text-text-secondary leading-relaxed break-words ${
              isMultiLine ? 'text-xs' : 'text-sm sm:text-base'
            }`}
            style={{ whiteSpace: isMultiLine ? 'pre-wrap' : 'normal' }}
            aria-label={`Scramble: ${scramble}`}
          >
            {scramble}
          </p>
        </div>
        <Tooltip content={copied ? 'Copied!' : 'Copy scramble'}>
          <button
            onClick={handleCopy}
            className="text-text-tertiary hover:text-white transition-colors p-1.5 mt-4 shrink-0"
            aria-label="Copy scramble to clipboard"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              {copied ? (
                <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <>
                  <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 5V3.5A1.5 1.5 0 009.5 2h-6A1.5 1.5 0 002 3.5v6A1.5 1.5 0 003.5 11H5" stroke="currentColor" strokeWidth="1.5" />
                </>
              )}
            </svg>
          </button>
        </Tooltip>
      </div>
    </motion.div>
  );
}
