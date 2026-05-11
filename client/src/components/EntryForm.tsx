import { useState } from 'react';
import type { FormEvent } from 'react';
import { MOODS, MOOD_EMOJI } from '../types';
import type { Mood, CreateEntryRequest } from '../types';

interface EntryFormProps {
  onSubmit: (data: CreateEntryRequest) => Promise<void>;
}

export function EntryForm({ onSubmit }: EntryFormProps) {
  const [mood, setMood] = useState<Mood>('neutral');
  const [energy, setEnergy] = useState(3);
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await onSubmit({ mood, energy, note, date });
      // Reset form on success
      setMood('neutral');
      setEnergy(3);
      setNote('');
      setDate(new Date().toISOString().split('T')[0]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="entry-form">
      <h2>How are you feeling?</h2>

      {error && <p className="error">{error}</p>}

      <div className="mood-selector">
        {MOODS.map((m) => (
          <button
            key={m}
            type="button"
            className={`mood-btn ${mood === m ? 'active' : ''}`}
            onClick={() => setMood(m)}
          >
            {MOOD_EMOJI[m]} {m}
          </button>
        ))}
      </div>

      <div className="energy-selector">
        <label>Energy Level: {energy}/5</label>
        <input
          type="range"
          min="1"
          max="5"
          value={energy}
          onChange={(e) => setEnergy(Number(e.target.value))}
        />
      </div>

      <div className="form-field">
        <label htmlFor="note">Note</label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What happened today?"
          rows={3}
        />
      </div>

      <div className="form-field">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button type="submit" className="submit-btn" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Log Entry'}
      </button>
    </form>
  );
}
