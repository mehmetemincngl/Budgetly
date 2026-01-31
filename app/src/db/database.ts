import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseAsync('expenses.db');

export async function initDB() {
  const database = await db;

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      note TEXT,
      date TEXT NOT NULL
    );
  `);
}
