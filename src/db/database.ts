import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('./tasks.db', (err) => {
    if (err) console.error(err);
    else console.log('SQLite connected');
});

db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT CHECK(status IN ('todo','in_progress','done')) DEFAULT 'todo',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;