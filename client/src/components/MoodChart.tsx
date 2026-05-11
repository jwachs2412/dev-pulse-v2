import { MOODS, MOOD_EMOJI } from '../types';
import type { MoodEntry, Mood } from '../types';

interface MoodChartProps {
  entries: MoodEntry[];
}

export function MoodChart({ entries }: MoodChartProps) {
  if (entries.length === 0) return null;

  // Count occurences of each mood
  const moodCounts = MOODS.reduce(
    (acc, mood) => {
      acc[mood] = entries.filter((e) => e.mood === mood).length;
      return acc;
    },
    {} as Record<Mood, number>,
  );

  const maxCount = Math.max(...Object.values(moodCounts));

  return (
    <div className="mood-chart">
      <h2>Mood Distribution</h2>
      <div className="chart-bars">
        {MOODS.map((mood) => (
          <div key={mood} className="chart-bar-container">
            <div
              className="chart-bar"
              style={{
                height: `${maxCount > 0 ? (moodCounts[mood] / maxCount) * 100 : 0}%`,
              }}
            />
            <span className="chart-label">
              {MOOD_EMOJI[mood]} {moodCounts[mood]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
