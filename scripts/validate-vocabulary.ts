import { rmSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { vocabularySeed } from '../data/vocabulary';
import { migrateDbIfNeeded } from '../lib/database';
import { nextReview } from '../lib/review';
import { examPaperSeed } from '../data/exam';
import { buildBackup, restoreBackup, validateBackup } from '../lib/backupCore';

const source = readFileSync('lib/database.ts', 'utf8');
for (const table of ['exam_papers', 'exam_drafts', 'exam_attempts']) if (!source.includes(`CREATE TABLE IF NOT EXISTS ${table}`)) throw new Error(`Missing exam table contract: ${table}`);
for (const table of ['vocabulary', 'vocabulary_progress', 'learning_records', 'reading_materials', 'reading_attempts', 'listening_materials', 'listening_attempts', 'writing_materials', 'writing_drafts', 'writing_attempts', 'speaking_materials', 'speaking_attempts', 'app_settings']) if (!source.includes(`CREATE TABLE IF NOT EXISTS ${table}`)) throw new Error(`Missing table contract: ${table}`);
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
const adapter = { execAsync: async (sql: string) => raw.exec(sql), getFirstAsync: async <T>(sql: string, ...args: any[]) => raw.prepare(sql).get(...args) as T, getAllAsync: async <T>(sql: string, ...args: any[]) => raw.prepare(sql).all(...args) as T[], runAsync: async (sql: string, ...args: any[]) => raw.prepare(sql).run(...args), withTransactionAsync: async (work: () => Promise<void>) => { raw.exec('BEGIN'); try { await work(); raw.exec('COMMIT'); } catch (error) { raw.exec('ROLLBACK'); throw error; } } };
await migrateDbIfNeeded(adapter as any);
await migrateDbIfNeeded(adapter as any);
const count = raw.prepare('SELECT COUNT(*) as count FROM vocabulary').get() as { count: number };
const levels = raw.prepare('SELECT level_code as levelCode, COUNT(*) as count FROM vocabulary GROUP BY level_code ORDER BY level_code').all() as { levelCode: string; count: number }[];
if (count.count !== 36 || levels.length !== 6 || levels.some((row) => row.count !== 6)) throw new Error('Migration seed count or level distribution failed');
const readingCount = raw.prepare('SELECT COUNT(*) as count FROM reading_materials').get() as { count: number };
const listeningCount = raw.prepare('SELECT COUNT(*) as count FROM listening_materials').get() as { count: number };
if (readingCount.count !== 6 || listeningCount.count !== 6) throw new Error(`Practice material count mismatch: reading=${readingCount.count}, listening=${listeningCount.count}`);
const writingCount = raw.prepare('SELECT COUNT(*) as count FROM writing_materials').get() as { count: number };
const speakingCount = raw.prepare('SELECT COUNT(*) as count FROM speaking_materials').get() as { count: number };
const draftCount = raw.prepare('SELECT COUNT(*) as count FROM writing_drafts').get() as { count: number };
if (writingCount.count !== 6 || speakingCount.count !== 6 || draftCount.count !== 6) throw new Error(`Writing/speaking seed count mismatch: writing=${writingCount.count}, speaking=${speakingCount.count}, drafts=${draftCount.count}`);
const examCount = raw.prepare('SELECT COUNT(*) as count FROM exam_papers').get() as { count: number };
if (examCount.count !== examPaperSeed.length || examPaperSeed.length !== 1) throw new Error(`Exam paper count mismatch: ${examCount.count}`);
const preserved = raw.prepare('SELECT status FROM vocabulary_progress WHERE word_id = ?').get('vocab-arrange') as { status: string };
if (preserved.status !== 'learning') throw new Error('Existing learning state was reset during migration');
const review = nextReview({ intervalDays: 1, ease: 2.5, correctCount: 0, wrongCount: 0, streak: 0 }, 'known', new Date('2026-01-01T00:00:00.000Z'));
raw.prepare('UPDATE vocabulary_progress SET status = ?, interval_days = ?, next_review_at = ? WHERE word_id = ?').run(review.status, review.intervalDays, review.nextReviewAt, 'vocab-arrange');
raw.prepare('INSERT INTO learning_records (word_id, action, occurred_at, previous_interval, next_interval, next_review_at) VALUES (?, ?, ?, ?, ?, ?)').run('vocab-arrange', 'known', '2026-01-01T00:00:00.000Z', 1, review.intervalDays, review.nextReviewAt);
raw.prepare('INSERT INTO reading_attempts (material_id, answers, score, total, completed_at) VALUES (?, ?, ?, ?, ?)').run('reading-l1-morning', '[1,0]', 2, 2, '2026-01-01T00:00:00.000Z');
raw.prepare('INSERT INTO listening_attempts (material_id, answers, score, total, completed_at) VALUES (?, ?, ?, ?, ?)').run('listening-l1-introduction', '[0,1]', 2, 2, '2026-01-01T00:00:00.000Z');
raw.prepare('UPDATE writing_drafts SET answer = ?, updated_at = ? WHERE material_id = ?').run('My saved draft', '2026-01-01T00:00:00.000Z', 'writing-l1-sentence');
raw.prepare('INSERT INTO writing_attempts (material_id, answer, completed_at) VALUES (?, ?, ?)').run('writing-l1-sentence', 'My final answer', '2026-01-01T00:00:00.000Z');
raw.prepare('INSERT INTO speaking_attempts (material_id, self_rating, recording_uri, recording_duration_seconds, completed_at) VALUES (?, ?, ?, ?, ?)').run('speaking-l1-self', '["yes"]', 'file:///document/recording.m4a', 12, '2026-01-01T00:00:00.000Z');
raw.prepare('INSERT INTO exam_drafts (paper_id, answers, elapsed_seconds, started_at, updated_at) VALUES (?, ?, ?, ?, ?)').run(examPaperSeed[0].id, '{"reading:reading-l4-supplier:q1":1}', 42, '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:42.000Z');
raw.prepare('INSERT INTO exam_attempts (paper_id, answers, objective_score, objective_total, elapsed_seconds, started_at, submitted_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(examPaperSeed[0].id, '{"reading:reading-l4-supplier:q1":1}', 1, 8, 42, '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:42.000Z');
raw.close();
const reopened = new DatabaseSync(dbPath);
const persisted = reopened.prepare('SELECT p.status, p.next_review_at as nextReviewAt, COUNT(r.id) as records FROM vocabulary_progress p LEFT JOIN learning_records r ON r.word_id = p.word_id WHERE p.word_id = ? GROUP BY p.word_id').get('vocab-arrange') as { status: string; nextReviewAt: string; records: number };
if (persisted.status !== 'learning' || !persisted.nextReviewAt || persisted.records !== 1) throw new Error('SQLite persistence or learning record test failed');
const practicePersistence = reopened.prepare('SELECT (SELECT COUNT(*) FROM reading_attempts) as reading, (SELECT COUNT(*) FROM listening_attempts) as listening').get() as { reading: number; listening: number };
if (practicePersistence.reading !== 1 || practicePersistence.listening !== 1) throw new Error('Practice attempt persistence test failed');
const writingPersistence = reopened.prepare('SELECT d.answer as draft, (SELECT COUNT(*) FROM writing_attempts) as attempts, (SELECT COUNT(*) FROM speaking_attempts) as speaking FROM writing_drafts d WHERE d.material_id = ?').get('writing-l1-sentence') as { draft: string; attempts: number; speaking: number };
if (writingPersistence.draft !== 'My saved draft' || writingPersistence.attempts !== 1 || writingPersistence.speaking !== 1) throw new Error('Writing/speaking persistence test failed');
const examPersistence = reopened.prepare('SELECT (SELECT COUNT(*) FROM exam_drafts) as drafts, (SELECT COUNT(*) FROM exam_attempts) as attempts, objective_score as score FROM exam_attempts WHERE paper_id = ?').get(examPaperSeed[0].id) as { drafts: number; attempts: number; score: number };
if (examPersistence.drafts !== 1 || examPersistence.attempts !== 1 || examPersistence.score !== 1) throw new Error('Exam draft/attempt persistence test failed');
const backupRows: Record<string, Record<string, unknown>[]> = {};
for (const table of ['schema_version', 'study_progress', 'study_sessions', 'vocabulary', 'vocabulary_progress', 'learning_records', 'reading_materials', 'reading_attempts', 'listening_materials', 'listening_attempts', 'writing_materials', 'writing_drafts', 'writing_attempts', 'speaking_materials', 'speaking_attempts', 'exam_papers', 'exam_drafts', 'exam_attempts', 'app_settings']) backupRows[table] = reopened.prepare(`SELECT * FROM ${table}`).all() as Record<string, unknown>[];
const backup = buildBackup(backupRows); validateBackup(backup);
let corruptRejected = false; try { validateBackup({ app: 'BEC MASTER', version: 1, includesRecordings: false, tables: { vocabulary: 'bad' } }); } catch { corruptRejected = true; }
let versionRejected = false; try { validateBackup({ ...backup, version: 999 }); } catch { versionRejected = true; }
if (!corruptRejected || !versionRejected) throw new Error('Corrupt or incompatible backup was accepted');
reopened.close();
const restoreDb = new DatabaseSync(dbPath);
const restoreAdapter = { getFirstAsync: async <T>(sql: string, ...args: any[]) => restoreDb.prepare(sql).get(...args) as T, getAllAsync: async <T>(sql: string, ...args: any[]) => restoreDb.prepare(sql).all(...args) as T[], runAsync: async (sql: string, ...args: any[]) => restoreDb.prepare(sql).run(...args), withTransactionAsync: async (work: () => Promise<void>) => { restoreDb.exec('BEGIN'); try { await work(); restoreDb.exec('COMMIT'); } catch (error) { restoreDb.exec('ROLLBACK'); throw error; } } };
await restoreBackup(restoreAdapter, backup);
const restoredCount = restoreDb.prepare('SELECT COUNT(*) as count FROM vocabulary').get() as { count: number };
if (restoredCount.count !== 36) throw new Error('Backup restore count mismatch');
let rollbackWorked = false; try { await restoreBackup(restoreAdapter, { ...backup, tables: { ...backup.tables, vocabulary: [{ id: 'broken' }] } }); } catch { rollbackWorked = true; }
const afterRollback = restoreDb.prepare('SELECT COUNT(*) as count FROM vocabulary').get() as { count: number };
if (!rollbackWorked || afterRollback.count !== 36) throw new Error('Failed restore did not roll back original data');
restoreDb.close();
const reopenedAfterRestore = new DatabaseSync(dbPath);
const finalCount = reopenedAfterRestore.prepare('SELECT COUNT(*) as count FROM vocabulary').get() as { count: number };
if (finalCount.count !== 36) throw new Error('Restored data did not persist after reopening');
reopenedAfterRestore.close(); rmSync(dbPath, { force: true });
console.log('Migration, report data, backup validation, restore persistence, corrupt/incompatible rejection, and transactional rollback checks passed.');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
