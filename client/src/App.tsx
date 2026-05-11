import { useState, useEffect } from 'react';
import type { MoodEntry, CreateEntryRequest } from './types';
import { getEntries, createEntry } from './services/api';
import { EntryForm } from './components/EntryForm';
import { EntryList } from './components/EntryList';
import { MoodChart } from './components/MoodChart';
import './App.css';

function App() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch entries on mount
  useEffect(() => {
    async function loadEntries() {
      try {
        const data = await getEntries();
        setEntries(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load entries');
      } finally {
        setIsLoading(false);
      }
    }

    loadEntries();
  }, []);

  // Handle new entry
  const handleSubmit = async (data: CreateEntryRequest): Promise<void> => {
    const newEntry = await createEntry(data);
    setEntries((prev) => [newEntry, ...prev]);
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <header>
        <h1>DevPulse - v2</h1>
        <p>Track your developer mood</p>
      </header>

      {error && <p className="error">{error}</p>}

      <EntryForm onSubmit={handleSubmit} />
      <MoodChart entries={entries} />
      <EntryList entries={entries} />
    </div>
  );
}

export default App;
