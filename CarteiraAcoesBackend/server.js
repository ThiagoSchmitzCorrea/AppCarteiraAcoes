const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 1234;

app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database('./users.db', (err) => {
  if (err) {
    console.error(err.message);
  }
});

db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha TEXT NOT NULL
)`);

app.post('/register', (req, res) => {
  const { nome, email, senha } = req.body;

  const hashedPassword = bcrypt.hashSync(senha, 8);

  const sql = `INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)`;
  db.run(sql, [nome, email, hashedPassword], function (err) {
    if (err) {
      return res.status(400).json({ message: 'Erro ao registrar usuário' });
    }
    res.status(201).json({ id: this.lastID, nome, email });
  });
});

app.post('/login', (req, res) => {
  const { email, senha } = req.body;

  const sql = `SELECT * FROM users WHERE email = ?`;
  db.get(sql, [email], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    const passwordIsValid = bcrypt.compareSync(senha, user.senha);
    if (!passwordIsValid) {
      return res.status(401).json({ auth: false, token: null });
    }

    res.status(200).json({ auth: true, id: user.id, nome: user.nome, email: user.email });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
