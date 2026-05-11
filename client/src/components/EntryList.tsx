import type { MoodEntry } from '../types';
import { MOOD_EMOJI } from '../types';

interface EntryListProps {
  entries: MoodEntry[];
}

export function EntryList({ entries }: EntryListProps) {
  if (entries.length === 0) {
    return (
      <div className="empty-state">
        <p>No entries yet. Log your first mood above!</p>
      </div>
    );
  }

  return (
    <div className="entry-list">
      <h2>Your Entries</h2>
      {entries.map((entry) => (
        <div key={entry.id} className="entry-card">
          <div className="entry-header">
            <span className="entry-mood">
              {MOOD_EMOJI[entry.mood]} {entry.mood}
            </span>
            <span className="entry-date">{entry.date}</span>
          </div>
          <div className="entry-energy">
            Energy: {'⚡'.repeat(entry.energy)}
            {'○'.repeat(5 - entry.energy)}
          </div>
          {entry.note && <p className="entry-note">{entry.note}</p>}
        </div>
      ))}
    </div>
  );
}
