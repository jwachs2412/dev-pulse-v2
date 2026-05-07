export interface MoodEntry {
  id: number;
  mood: 'happy' | 'neutral' | 'sad' | 'frustrated' | 'energized';
  energy: number;
  note: string;
  date: string;
  createdAt: string;
}

export type CreateEntryRequest = Omit<MoodEntry, 'id' | 'createdAt'>;
