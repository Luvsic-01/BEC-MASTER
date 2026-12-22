import type { BackupActions } from './backupTypes';
export function useBackupActions(): BackupActions { return { exportBackup: async () => { throw new Error('网页端不支持本机 SQLite 备份分享，请在 iPhone 应用中操作。'); }, pickBackup: async () => { throw new Error('网页端不支持本机 SQLite 恢复，请在 iPhone 应用中操作。'); } }; }
