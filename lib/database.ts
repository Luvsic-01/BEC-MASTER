import type { SQLiteDatabase } from 'expo-sqlite';
import { vocabularySeed } from '@/data/vocabulary';

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  await db.execAsync(`PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS study_progress (id INTEGER PRIMARY KEY NOT NULL, task_id TEXT NOT NULL UNIQUE, completed INTEGER NOT NULL DEFAULT 0, completed_at TEXT);
    CREATE TABLE IF NOT EXISTS study_sessions (id INTEGER PRIMARY KEY NOT NULL, module TEXT NOT NULL, started_at TEXT NOT NULL, duration_seconds INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS vocabulary (id TEXT PRIMARY KEY NOT NULL, word TEXT NOT NULL, phonetic TEXT NOT NULL, part_of_speech TEXT NOT NULL, meaning_zh TEXT NOT NULL, example TEXT NOT NULL, collocations TEXT NOT NULL, level TEXT NOT NULL, topic TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS vocabulary_progress (word_id TEXT PRIMARY KEY NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE, status TEXT NOT NULL DEFAULT 'new', is_favorite INTEGER NOT NULL DEFAULT 0, correct_count INTEGER NOT NULL DEFAULT 0, wrong_count INTEGER NOT NULL DEFAULT 0, streak INTEGER NOT NULL DEFAULT 0, interval_days INTEGER NOT NULL DEFAULT 1, ease REAL NOT NULL DEFAULT 2.5, next_review_at TEXT, last_studied_at TEXT);
    CREATE TABLE IF NOT EXISTS learning_records (id INTEGER PRIMARY KEY NOT NULL, word_id TEXT NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE, action TEXT NOT NULL, occurred_at TEXT NOT NULL, previous_interval INTEGER NOT NULL DEFAULT 1, next_interval INTEGER NOT NULL DEFAULT 1, next_review_at TEXT);
  `);
  const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM schema_version');
  if (!result || result.count === 0) await db.runAsync('INSERT INTO schema_version (version) VALUES (?)', 2);
  await seedVocabulary(db);
}

async function seedVocabulary(db: SQLiteDatabase) {
  for (const item of vocabularySeed) {
    await db.runAsync(
      `INSERT OR IGNORE INTO vocabulary (id, word, phonetic, part_of_speech, meaning_zh, example, collocations, level, topic) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      item.id, item.word, item.phonetic, item.partOfSpeech, item.meaningZh, item.example, JSON.stringify(item.collocations), item.level, item.topic,
    );
    await db.runAsync(`INSERT OR IGNORE INTO vocabulary_progress (word_id) VALUES (?)`, item.id);
  }
}
