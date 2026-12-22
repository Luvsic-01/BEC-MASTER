import { useCallback } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';
import { BACKUP_TABLES, type BackupActions } from './backupTypes';
import { buildBackup, restoreBackup, validateBackup, summarizeBackup } from './backupCore';
export function useBackupActions(): BackupActions { const db = useSQLiteContext(); const exportBackup = useCallback(async () => { const rows: Record<string, Record<string, unknown>[]> = {}; for (const name of BACKUP_TABLES) rows[name] = await db.getAllAsync<Record<string, unknown>>(`SELECT * FROM ${name}`); const backup = buildBackup(rows); const file = new File(Paths.cache, `bec-master-backup-${Date.now()}.json`); if (file.exists) file.delete(); file.create(); await file.write(JSON.stringify(backup, null, 2)); if (!(await Sharing.isAvailableAsync())) throw new Error('当前设备没有可用的系统分享功能。'); await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: '导出 BEC MASTER 备份' }); return summarizeBackup(backup); }, [db]); const pickBackup = useCallback(async () => { const result = await DocumentPicker.getDocumentAsync({ type: 'application/json', copyToCacheDirectory: true }); if (result.canceled) return null; const text = await new File(result.assets[0].uri).text(); const backup = validateBackup(JSON.parse(text)); return { backup, summary: summarizeBackup(backup), restore: async () => restoreBackup(db, backup) }; }, [db]); return { exportBackup, pickBackup }; }
