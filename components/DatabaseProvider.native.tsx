import { SQLiteProvider } from 'expo-sqlite';
import { migrateDbIfNeeded } from '@/lib/database';
import type { PropsWithChildren } from 'react';
export function DatabaseProvider({ children }: PropsWithChildren) { return <SQLiteProvider databaseName="bec-master.db" onInit={migrateDbIfNeeded}>{children}</SQLiteProvider>; }
