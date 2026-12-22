import type { SQLiteDatabase } from 'expo-sqlite';
import { vocabularySeed } from '@/data/vocabulary';
import { readingSeed } from '@/data/reading';
import { listeningSeed } from '@/data/listening';
import { writingSeed } from '@/data/writing';
import { speakingSeed } from '@/data/speaking';
import { examPaperSeed } from '@/data/exam';

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  await db.execAsync(`PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS study_progress (id INTEGER PRIMARY KEY NOT NULL, task_id TEXT NOT NULL UNIQUE, completed INTEGER NOT NULL DEFAULT 0, completed_at TEXT);
    CREATE TABLE IF NOT EXISTS study_sessions (id INTEGER PRIMARY KEY NOT NULL, module TEXT NOT NULL, started_at TEXT NOT NULL, duration_seconds INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS vocabulary (id TEXT PRIMARY KEY NOT NULL, word TEXT NOT NULL, phonetic TEXT NOT NULL, part_of_speech TEXT NOT NULL, meaning_zh TEXT NOT NULL, example TEXT NOT NULL, collocations TEXT NOT NULL, level TEXT NOT NULL, topic TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS vocabulary_progress (word_id TEXT PRIMARY KEY NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE, status TEXT NOT NULL DEFAULT 'new', is_favorite INTEGER NOT NULL DEFAULT 0, correct_count INTEGER NOT NULL DEFAULT 0, wrong_count INTEGER NOT NULL DEFAULT 0, streak INTEGER NOT NULL DEFAULT 0, interval_days INTEGER NOT NULL DEFAULT 1, ease REAL NOT NULL DEFAULT 2.5, next_review_at TEXT, last_studied_at TEXT);
    CREATE TABLE IF NOT EXISTS learning_records (id INTEGER PRIMARY KEY NOT NULL, word_id TEXT NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE, action TEXT NOT NULL, occurred_at TEXT NOT NULL, previous_interval INTEGER NOT NULL DEFAULT 1, next_interval INTEGER NOT NULL DEFAULT 1, next_review_at TEXT);
    CREATE TABLE IF NOT EXISTS reading_materials (id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, level_code TEXT NOT NULL, level_name TEXT NOT NULL, body TEXT NOT NULL, translation TEXT NOT NULL, key_vocabulary TEXT NOT NULL, questions TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS reading_attempts (id INTEGER PRIMARY KEY NOT NULL, material_id TEXT NOT NULL REFERENCES reading_materials(id) ON DELETE CASCADE, answers TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, completed_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS listening_materials (id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, level_code TEXT NOT NULL, level_name TEXT NOT NULL, script TEXT NOT NULL, translation TEXT NOT NULL, key_vocabulary TEXT NOT NULL, questions TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS listening_attempts (id INTEGER PRIMARY KEY NOT NULL, material_id TEXT NOT NULL REFERENCES listening_materials(id) ON DELETE CASCADE, answers TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, completed_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS writing_materials (id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, level_code TEXT NOT NULL, level_name TEXT NOT NULL, task TEXT NOT NULL, guidance TEXT NOT NULL, reference_answer TEXT NOT NULL, self_check TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS writing_drafts (material_id TEXT PRIMARY KEY NOT NULL REFERENCES writing_materials(id) ON DELETE CASCADE, answer TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL, submitted INTEGER NOT NULL DEFAULT 0, submitted_at TEXT);
    CREATE TABLE IF NOT EXISTS writing_attempts (id INTEGER PRIMARY KEY NOT NULL, material_id TEXT NOT NULL REFERENCES writing_materials(id) ON DELETE CASCADE, answer TEXT NOT NULL, completed_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS speaking_materials (id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, level_code TEXT NOT NULL, level_name TEXT NOT NULL, prompt TEXT NOT NULL, sample TEXT NOT NULL, prep_seconds INTEGER NOT NULL, checklist TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS speaking_attempts (id INTEGER PRIMARY KEY NOT NULL, material_id TEXT NOT NULL REFERENCES speaking_materials(id) ON DELETE CASCADE, self_rating TEXT NOT NULL, recording_uri TEXT, recording_duration_seconds INTEGER NOT NULL DEFAULT 0, completed_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS exam_papers (id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL, suggested_minutes INTEGER NOT NULL, is_reduced INTEGER NOT NULL DEFAULT 1, payload TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS exam_drafts (paper_id TEXT PRIMARY KEY NOT NULL REFERENCES exam_papers(id) ON DELETE CASCADE, answers TEXT NOT NULL, elapsed_seconds INTEGER NOT NULL DEFAULT 0, started_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS exam_attempts (id INTEGER PRIMARY KEY NOT NULL, paper_id TEXT NOT NULL REFERENCES exam_papers(id) ON DELETE CASCADE, answers TEXT NOT NULL, objective_score INTEGER NOT NULL, objective_total INTEGER NOT NULL, elapsed_seconds INTEGER NOT NULL, started_at TEXT NOT NULL, submitted_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL, updated_at TEXT NOT NULL);
  `);
  await addColumnIfMissing(db, 'vocabulary', 'phonetic_us', 'TEXT NOT NULL DEFAULT \'\'');
  await addColumnIfMissing(db, 'vocabulary', 'phonetic_uk', 'TEXT NOT NULL DEFAULT \'\'');
  await addColumnIfMissing(db, 'vocabulary', 'example_zh', 'TEXT NOT NULL DEFAULT \'\'');
  await addColumnIfMissing(db, 'vocabulary', 'derivatives', 'TEXT NOT NULL DEFAULT \'[]\'');
  await addColumnIfMissing(db, 'vocabulary', 'level_code', 'TEXT NOT NULL DEFAULT \'L1\'');
  await addColumnIfMissing(db, 'vocabulary', 'level_name', 'TEXT NOT NULL DEFAULT \'基础高频英语\'');
  const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM schema_version');
  if (!result || result.count === 0) await db.runAsync('INSERT INTO schema_version (version) VALUES (?)', 7);
  else if (result.count > 0) await db.runAsync('UPDATE schema_version SET version = MAX(version, ?)', 7);
  await seedVocabulary(db);
  await seedPracticeMaterials(db);
  await seedWritingSpeaking(db);
  await seedExamPapers(db);
  await db.runAsync('INSERT OR IGNORE INTO app_settings (key, value, updated_at) VALUES (?, ?, ?)', 'daily_goal_minutes', '120', new Date().toISOString());
  await db.runAsync('INSERT OR IGNORE INTO app_settings (key, value, updated_at) VALUES (?, ?, ?)', 'speech_rate', '1', new Date().toISOString());
}

async function seedExamPapers(db: SQLiteDatabase) {
  for (const paper of examPaperSeed) await db.runAsync('INSERT OR IGNORE INTO exam_papers (id, title, description, suggested_minutes, is_reduced, payload) VALUES (?, ?, ?, ?, ?, ?)', paper.id, paper.title, paper.description, paper.suggestedMinutes, paper.isReduced ? 1 : 0, JSON.stringify(paper));
}

async function seedPracticeMaterials(db: SQLiteDatabase) {
  for (const item of readingSeed) {
    await db.runAsync(`INSERT OR IGNORE INTO reading_materials (id, title, level_code, level_name, body, translation, key_vocabulary, questions) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, item.id, item.title, item.levelCode, item.levelName, item.body, item.translation, JSON.stringify(item.keyVocabulary), JSON.stringify(item.questions));
  }
  for (const item of listeningSeed) {
    await db.runAsync(`INSERT OR IGNORE INTO listening_materials (id, title, level_code, level_name, script, translation, key_vocabulary, questions) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, item.id, item.title, item.levelCode, item.levelName, item.script, item.translation, JSON.stringify(item.keyVocabulary), JSON.stringify(item.questions));
  }
}

async function seedWritingSpeaking(db: SQLiteDatabase) {
  for (const item of writingSeed) {
    await db.runAsync(`INSERT OR IGNORE INTO writing_materials (id, title, level_code, level_name, task, guidance, reference_answer, self_check) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, item.id, item.title, item.levelCode, item.levelName, item.task, item.guidance, item.reference, JSON.stringify(item.selfCheck));
    await db.runAsync(`INSERT OR IGNORE INTO writing_drafts (material_id, answer, updated_at) VALUES (?, '', ?)`, item.id, new Date().toISOString());
  }
  for (const item of speakingSeed) {
    await db.runAsync(`INSERT OR IGNORE INTO speaking_materials (id, title, level_code, level_name, prompt, sample, prep_seconds, checklist) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, item.id, item.title, item.levelCode, item.levelName, item.prompt, item.sample, item.prepSeconds, JSON.stringify(item.checklist));
  }
}

async function addColumnIfMissing(db: SQLiteDatabase, table: string, column: string, definition: string) {
  const columns = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${table})`);
  if (!columns.some((item) => item.name === column)) await db.execAsync(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
}

async function seedVocabulary(db: SQLiteDatabase) {
  for (const item of vocabularySeed) {
    await db.runAsync(`INSERT OR IGNORE INTO vocabulary (id, word, phonetic, phonetic_us, phonetic_uk, part_of_speech, meaning_zh, example, example_zh, collocations, derivatives, level, level_code, level_name, topic) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, item.id, item.word, item.phoneticUs, item.phoneticUs, item.phoneticUk, item.partOfSpeech, item.meaningZh, item.example, item.exampleZh, JSON.stringify(item.collocations), JSON.stringify(item.derivatives), item.levelCode, item.levelCode, item.levelName, item.topic);
    await db.runAsync(`UPDATE vocabulary SET word = ?, phonetic = ?, phonetic_us = ?, phonetic_uk = ?, part_of_speech = ?, meaning_zh = ?, example = ?, example_zh = ?, collocations = ?, derivatives = ?, level = ?, level_code = ?, level_name = ?, topic = ? WHERE id = ?`, item.word, item.phoneticUs, item.phoneticUs, item.phoneticUk, item.partOfSpeech, item.meaningZh, item.example, item.exampleZh, JSON.stringify(item.collocations), JSON.stringify(item.derivatives), item.levelCode, item.levelCode, item.levelName, item.topic, item.id);
    await db.runAsync(`INSERT OR IGNORE INTO vocabulary_progress (word_id) VALUES (?)`, item.id);
  }
}
