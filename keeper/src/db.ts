import Database from "better-sqlite3";
const db = new Database("keeper.db");
db.exec(`CREATE TABLE IF NOT EXISTS schedules (id INTEGER PRIMARY KEY, vault TEXT, token TEXT, amount TEXT, cron TEXT, toAddress TEXT)`);
export default db;
