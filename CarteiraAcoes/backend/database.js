const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./users.db', (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Servidor conectado ao banco de dados.');
    }
});

db.run(`CREATE TABLE IF NOT EXISTS users (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   nome TEXT NOT NULL,
   email TEXT NOT NULL UNIQUE,
   senha TEXT NOT NULL
)`);

db.run(`CREATE TABLE IF NOT EXISTS balances (
   user_id INTEGER PRIMARY KEY,
   saldo REAL NOT NULL DEFAULT 0,
   FOREIGN KEY(user_id) REFERENCES users(id)
)`);

db.run(`CREATE TABLE IF NOT EXISTS user_stocks (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   user_id INTEGER NOT NULL,
   ticker TEXT NOT NULL,
   price REAL NOT NULL,
   quantidade INTEGER NOT NULL,
   FOREIGN KEY(user_id) REFERENCES users(id)
)`);

db.run(`
    INSERT INTO balances (user_id, saldo)
    SELECT id, 0
    FROM users
    WHERE id NOT IN (SELECT user_id FROM balances)
`, (err) => {
    if (err) {
        console.error('Erro ao corrigir saldos iniciais:', err.message);
    } else {
        console.log('Saldos iniciais corrigidos para usuários existentes.');
    }
});

module.exports = db;
