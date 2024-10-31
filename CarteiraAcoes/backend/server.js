const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 1234;

app.use(cors());
app.use(bodyParser.json());

app.post('/register', (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ message: 'Todos os campos (nome, email, senha) são obrigatórios.' });
  }

  const sql = `INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)`;
  db.run(sql, [nome, email, senha], function (err) {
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
    
    if (senha !== user.senha) {
      return res.status(401).json({ auth: false, token: null });
    }

    res.status(200).json({ auth: true, id: user.id, nome: user.nome, email: user.email });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
