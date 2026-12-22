export const BACKUP_VERSION = 1;
export const BACKUP_TABLES = ['schema_version', 'study_progress', 'study_sessions', 'vocabulary', 'vocabulary_progress', 'learning_records', 'reading_materials', 'reading_attempts', 'listening_materials', 'listening_attempts', 'writing_materials', 'writing_drafts', 'writing_attempts', 'speaking_materials', 'speaking_attempts', 'exam_papers', 'exam_drafts', 'exam_attempts', 'app_settings'] as const;
export type BackupTableName = (typeof BACKUP_TABLES)[number];
export type BackupPayload = { app: 'BEC MASTER'; version: number; createdAt: string; includesRecordings: false; tables: Partial<Record<BackupTableName, Record<string, unknown>[]>> };
export type BackupSummary = { createdAt: string; version: number; includesRecordings: false; counts: Record<string, number> };
export type BackupActions = { exportBackup: () => Promise<BackupSummary>; pickBackup: () => Promise<{ backup: BackupPayload; summary: BackupSummary; restore: () => Promise<void> } | null> };
