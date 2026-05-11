export interface MoodEntry {
  id: number;
  mood: Mood;
  energy: number;
  note: string;
  date: string;
  createdAt: string;
}

export type Mood = 'happy' | 'neutral' | 'sad' | 'frustrated' | 'energized';

export type CreateEntryRequest = Omit<MoodEntry, 'id' | 'createdAt'>;

export const MOODS: Mood[] = [
  'happy',
  'neutral',
  'sad',
  'frustrated',
  'energized',
];

export const MOOD_EMOJI: Record<Mood, string> = {
  happy: '😊',
  neutral: '😐',
  sad: '😢',
  frustrated: '😤',
  energized: '⚡',
};
