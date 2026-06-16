'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface SessionSelectorProps {
  sessions: string[];
  currentSession: string;
  onSelectSession: (session: string) => void;
  onCreateSession: (name: string) => void;
  onDeleteSession: (session: string) => void;
}

export function SessionSelector({
  sessions, currentSession, onSelectSession, onCreateSession, onDeleteSession,
}: SessionSelectorProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');

  const handleCreate = () => {
    if (newName.trim()) {
      onCreateSession(newName.trim());
      setNewName('');
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs text-text-tertiary uppercase tracking-wider font-medium">Sessions</h3>
        <Button size="sm" variant="ghost" onClick={() => setIsCreating(!isCreating)}>
          {isCreating ? 'Cancel' : '+ New'}
        </Button>
      </div>

      {isCreating && (
        <div className="flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            placeholder="Session name"
            className="flex-1 bg-black border border-border rounded-btn px-2.5 py-1.5 text-xs text-white placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-white/20"
            autoFocus
          />
          <Button size="sm" variant="primary" onClick={handleCreate}>Add</Button>
        </div>
      )}

      <div className="space-y-1">
        {sessions.map((session) => (
          <div
            key={session}
            className={`flex items-center justify-between px-2.5 py-1.5 rounded-btn cursor-pointer transition-colors ${
              session === currentSession ? 'bg-white/10 text-white' : 'text-text-secondary hover:bg-surface-hover'
            }`}
            onClick={() => onSelectSession(session)}
            role="button"
            tabIndex={0}
          >
            <span className="text-sm truncate">{session}</span>
            {sessions.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); onDeleteSession(session); }}
                className="text-text-tertiary hover:text-warning text-xs transition-colors ml-2"
                aria-label={`Delete session ${session}`}
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
