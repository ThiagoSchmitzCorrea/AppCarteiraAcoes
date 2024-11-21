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
          return res.status(404).json({ sucesso: false, mensagem: 'Usuário não encontrado' });
      }

      if (senha !== user.senha) {
          return res.status(401).json({ sucesso: false, mensagem: 'Senha incorreta' });
      }

      res.status(200).json({
          sucesso: true,
          userId: user.id,
          nome: user.nome,
      });
  });
});

app.get('/saldo/:id', (req, res) => {
  const userId = req.params.id;
  const sql = `SELECT saldo FROM balances WHERE user_id = ?`;

  db.get(sql, [userId], (err, row) => {
      if (err) {
          return res.status(500).json({ message: 'Erro ao consultar saldo' });
      }

      if (!row) {
          return res.status(404).json({ message: 'Saldo não encontrado' });
      }

      res.status(200).json({ saldo: row.saldo });
  });
});

app.post('/deposito', (req, res) => {
  const { userId, valor } = req.body;

  if (valor <= 0) {
      return res.status(400).json({ message: 'Valor inválido para depósito' });
  }

  const sql = `UPDATE balances SET saldo = saldo + ? WHERE user_id = ?`;

  db.run(sql, [valor, userId], function (err) {
      if (err) {
          return res.status(500).json({ message: 'Erro ao realizar depósito' });
      }

      res.status(200).json({ message: 'Depósito realizado com sucesso' });
  });
});

app.post('/retirada', (req, res) => {
  const { userId, valor } = req.body;

  if (valor <= 0) {
      return res.status(400).json({ message: 'Valor inválido para retirada' });
  }

  const sql = `SELECT saldo FROM balances WHERE user_id = ?`;
  db.get(sql, [userId], (err, row) => {
      if (err || !row) {
          return res.status(500).json({ message: 'Erro ao consultar saldo' });
      }

      if (row.saldo < valor) {
          return res.status(400).json({ message: 'Saldo insuficiente' });
      }

      const updateSql = `UPDATE balances SET saldo = saldo - ? WHERE user_id = ?`;
      db.run(updateSql, [valor, userId], function (err) {
          if (err) {
              return res.status(500).json({ message: 'Erro ao realizar retirada' });
          }

          res.status(200).json({ message: 'Retirada realizada com sucesso' });
      });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
