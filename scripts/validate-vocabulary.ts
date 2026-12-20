import { rmSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { vocabularySeed } from '../data/vocabulary';
import { migrateDbIfNeeded } from '../lib/database';
import { nextReview } from '../lib/review';

const source = readFileSync('lib/database.ts', 'utf8');
for (const table of ['vocabulary', 'vocabulary_progress', 'learning_records']) if (!source.includes(`CREATE TABLE IF NOT EXISTS ${table}`)) throw new Error(`Missing table contract: ${table}`);
if (vocabularySeed.length !== 36) throw new Error(`Expected 36 seed entries, got ${vocabularySeed.length}`);
if (new Set(vocabularySeed.map((item) => item.id)).size !== vocabularySeed.length) throw new Error('Duplicate vocabulary IDs');
if (new Set(vocabularySeed.map((item) => item.word)).size !== vocabularySeed.length) throw new Error('Duplicate vocabulary words');
for (const level of ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']) if (vocabularySeed.filter((item) => item.levelCode === level).length !== 6) throw new Error(`${level} must contain six entries`);
for (const item of vocabularySeed) if (!item.phoneticUs || !item.phoneticUk || !item.exampleZh || !item.collocations.length || !item.derivatives.length) throw new Error(`Incomplete entry: ${item.word}`);

async function main() {
const dbPath = `.vocabulary-test-${Date.now()}.sqlite`;
const raw = new DatabaseSync(dbPath);
// Simulate the previous app schema so this validates the real migration path, not a fresh-only database.
raw.exec(`CREATE TABLE schema_version (version INTEGER NOT NULL); INSERT INTO schema_version VALUES (2); CREATE TABLE study_progress (id INTEGER PRIMARY KEY, task_id TEXT UNIQUE, completed INTEGER, completed_at TEXT); CREATE TABLE study_sessions (id INTEGER PRIMARY KEY, module TEXT, started_at TEXT, duration_seconds INTEGER); CREATE TABLE vocabulary (id TEXT PRIMARY KEY, word TEXT, phonetic TEXT, part_of_speech TEXT, meaning_zh TEXT, example TEXT, collocations TEXT, level TEXT, topic TEXT); CREATE TABLE vocabulary_progress (word_id TEXT PRIMARY KEY, status TEXT DEFAULT 'new', is_favorite INTEGER DEFAULT 0, correct_count INTEGER DEFAULT 0, wrong_count INTEGER DEFAULT 0, streak INTEGER DEFAULT 0, interval_days INTEGER DEFAULT 1, ease REAL DEFAULT 2.5, next_review_at TEXT, last_studied_at TEXT); CREATE TABLE learning_records (id INTEGER PRIMARY KEY, word_id TEXT, action TEXT, occurred_at TEXT, previous_interval INTEGER, next_interval INTEGER, next_review_at TEXT); INSERT INTO vocabulary VALUES ('vocab-arrange', 'old arrange', '/old/', 'v.', '旧释义', 'old example', '[]', '基础', '旧主题'); INSERT INTO vocabulary_progress (word_id, status) VALUES ('vocab-arrange', 'learning');`);
const adapter = { execAsync: async (sql: string) => raw.exec(sql), getFirstAsync: async <T>(sql: string, ...args: any[]) => raw.prepare(sql).get(...args) as T, getAllAsync: async <T>(sql: string, ...args: any[]) => raw.prepare(sql).all(...args) as T[], runAsync: async (sql: string, ...args: any[]) => raw.prepare(sql).run(...args) };
await migrateDbIfNeeded(adapter as any);
await migrateDbIfNeeded(adapter as any);
const count = raw.prepare('SELECT COUNT(*) as count FROM vocabulary').get() as { count: number };
const levels = raw.prepare('SELECT level_code as levelCode, COUNT(*) as count FROM vocabulary GROUP BY level_code ORDER BY level_code').all() as { levelCode: string; count: number }[];
if (count.count !== 36 || levels.length !== 6 || levels.some((row) => row.count !== 6)) throw new Error('Migration seed count or level distribution failed');
const preserved = raw.prepare('SELECT status FROM vocabulary_progress WHERE word_id = ?').get('vocab-arrange') as { status: string };
if (preserved.status !== 'learning') throw new Error('Existing learning state was reset during migration');
const review = nextReview({ intervalDays: 1, ease: 2.5, correctCount: 0, wrongCount: 0, streak: 0 }, 'known', new Date('2026-01-01T00:00:00.000Z'));
raw.prepare('UPDATE vocabulary_progress SET status = ?, interval_days = ?, next_review_at = ? WHERE word_id = ?').run(review.status, review.intervalDays, review.nextReviewAt, 'vocab-arrange');
raw.prepare('INSERT INTO learning_records (word_id, action, occurred_at, previous_interval, next_interval, next_review_at) VALUES (?, ?, ?, ?, ?, ?)').run('vocab-arrange', 'known', '2026-01-01T00:00:00.000Z', 1, review.intervalDays, review.nextReviewAt);
raw.close();
const reopened = new DatabaseSync(dbPath);
const persisted = reopened.prepare('SELECT p.status, p.next_review_at as nextReviewAt, COUNT(r.id) as records FROM vocabulary_progress p LEFT JOIN learning_records r ON r.word_id = p.word_id WHERE p.word_id = ? GROUP BY p.word_id').get('vocab-arrange') as { status: string; nextReviewAt: string; records: number };
if (persisted.status !== 'learning' || !persisted.nextReviewAt || persisted.records !== 1) throw new Error('SQLite persistence or learning record test failed');
reopened.close(); rmSync(dbPath, { force: true });
console.log('Migration, 36-entry seed, six-level distribution, SQLite read/write, review scheduling, state preservation, and reopen persistence checks passed.');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
