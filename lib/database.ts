import type { SQLiteDatabase } from 'expo-sqlite';
export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  await db.execAsync(`PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS study_progress (id INTEGER PRIMARY KEY NOT NULL, task_id TEXT NOT NULL UNIQUE, completed INTEGER NOT NULL DEFAULT 0, completed_at TEXT); CREATE TABLE IF NOT EXISTS vocabulary_reviews (id INTEGER PRIMARY KEY NOT NULL, word_id TEXT NOT NULL UNIQUE, interval_days INTEGER NOT NULL DEFAULT 1, next_review_at TEXT, ease REAL NOT NULL DEFAULT 2.5, correct_count INTEGER NOT NULL DEFAULT 0, wrong_count INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS study_sessions (id INTEGER PRIMARY KEY NOT NULL, module TEXT NOT NULL, started_at TEXT NOT NULL, duration_seconds INTEGER NOT NULL DEFAULT 0);`);
  const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM schema_version');
  if (!result || result.count === 0) await db.runAsync('INSERT INTO schema_version (version) VALUES (?)', 1);
}
