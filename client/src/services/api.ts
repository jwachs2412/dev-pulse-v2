import type { MoodEntry, CreateEntryRequest } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export async function getEntries(): Promise<MoodEntry[]> {
  const response = await fetch(`${API_URL}/entries`);

  if (!response.ok) {
    throw new Error(`Failed to fetch entires: ${response.status}`);
  }

  return response.json();
}

export async function createEntry(
  data: CreateEntryRequest,
): Promise<MoodEntry> {
  const response = await fetch(`${API_URL}/entries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response
      .json()
      .catch(() => ({ errors: ['Request failed'] }));
    throw new Error(errorData.errors?.join(', ') || 'Failed to create entry');
  }

  return response.json();
}
