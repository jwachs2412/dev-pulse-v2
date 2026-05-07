import { Router, Request, Response } from 'express';
import { MoodEntry, CreateEntryRequest } from '../types';

const router = Router();

// In-memory data store
const entries: MoodEntry[] = [];
let nextId = 1;

// Valid mood values
const VALID_MOODS = [
  'happy',
  'neutral',
  'sad',
  'frustrated',
  'energized',
] as const;

// GET /api/entries - Return all entries
router.get('/', (_req: Request, res: Response) => {
  res.json(entries);
});

// POST /api/entries - Create a new entry
router.post('/', (req: Request, res: Response) => {
  const { mood, energy, note, date } = req.body as CreateEntryRequest;

  // Validation
  const errors: string[] = [];

  if (!mood || !VALID_MOODS.includes(mood)) {
    errors.push(`mood must be one of: ${VALID_MOODS.join(', ')}`);
  }

  if (
    energy === undefined ||
    typeof energy !== 'number' ||
    energy < 1 ||
    energy > 5
  ) {
    errors.push('energy must be a number between 1 and 5');
  }

  if (typeof note !== 'string') {
    errors.push('note must be a string');
  }

  if (!date) {
    errors.push('date is required');
  }

  if (errors.length > 0) {
    res.status(400).json({ errors });
    return;
  }

  // Create entry
  const newEntry: MoodEntry = {
    id: nextId++,
    mood,
    energy,
    note: note || '',
    date,
    createdAt: new Date().toISOString(),
  };

  entries.push(newEntry);
  res.status(201).json(newEntry);
});

export { router as entriesRouter };
