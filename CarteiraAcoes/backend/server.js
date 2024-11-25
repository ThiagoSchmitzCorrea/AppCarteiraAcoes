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

app.post('/comprar', (req, res) => {
  const { userId, ticker, price, quantidade } = req.body;

  if (!ticker || !price || !quantidade || quantidade <= 0) {
    return res.status(400).json({ message: 'Dados inválidos para compra.' });
  }

  const verificarSaldoSql = `SELECT saldo FROM balances WHERE user_id = ?`;
  db.get(verificarSaldoSql, [userId], (err, row) => {
    if (err || !row) {
      return res.status(500).json({ message: 'Erro ao consultar saldo.' });
    }

    const custoTotal = price * quantidade;

    if (row.saldo < custoTotal) {
      return res.status(400).json({ message: 'Saldo insuficiente para a compra.' });
    }

    const atualizarSaldoSql = `UPDATE balances SET saldo = saldo - ? WHERE user_id = ?`;
    const registrarCompraSql = `
      INSERT INTO user_stocks (user_id, ticker, price, quantidade)
      VALUES (?, ?, ?, ?)
    `;
    const registrarTransacaoSql = `
      INSERT INTO transactions (user_id, tipo, ticker, quantidade, valor)
      VALUES (?, 'compra', ?, ?, ?)
    `;

    db.serialize(() => {
      db.run(atualizarSaldoSql, [custoTotal, userId]);
      db.run(registrarCompraSql, [userId, ticker, price, quantidade]);
      db.run(registrarTransacaoSql, [userId, ticker, quantidade, custoTotal], function (err) {
        if (err) {
          return res.status(500).json({ message: 'Erro ao registrar transação.' });
        }

        res.status(200).json({ message: 'Compra registrada com sucesso.' });
      });
    });
  });
});

app.get('/acoes/:userId', (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT ticker, price, SUM(quantidade) AS quantidade
    FROM user_stocks
    WHERE user_id = ?
    GROUP BY ticker, price
  `;
  db.all(sql, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Erro ao buscar ações do usuário.' });
    }

    res.status(200).json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

app.post('/vender', (req, res) => {
  const { userId, ticker, quantidade } = req.body;

  if (!ticker || quantidade <= 0) {
    return res.status(400).json({ message: 'Dados inválidos para venda.' });
  }

  const verificarQuantidadeSql = `
    SELECT SUM(quantidade) AS quantidade_total, price
    FROM user_stocks 
    WHERE user_id = ? AND ticker = ?
  `;

  db.get(verificarQuantidadeSql, [userId, ticker], (err, row) => {
    if (err || !row || row.quantidade_total < quantidade) {
      return res.status(400).json({ message: 'Quantidade insuficiente para venda.' });
    }

    const receita = row.price * quantidade;
    const atualizarSaldoSql = `UPDATE balances SET saldo = saldo + ? WHERE user_id = ?`;
    const registrarVendaSql = `
      INSERT INTO user_stocks (user_id, ticker, price, quantidade)
      VALUES (?, ?, ?, ?)
    `;
    const registrarTransacaoSql = `
      INSERT INTO transactions (user_id, tipo, ticker, quantidade, valor)
      VALUES (?, 'venda', ?, ?, ?)
    `;

    db.serialize(() => {
      db.run(atualizarSaldoSql, [receita, userId]);
      db.run(registrarVendaSql, [userId, ticker, row.price, -quantidade]);
      db.run(registrarTransacaoSql, [userId, ticker, quantidade, receita], function (err) {
        if (err) {
          return res.status(500).json({ message: 'Erro ao registrar transação.' });
        }

        res.status(200).json({ message: 'Venda registrada com sucesso.', receita });
      });
    });
  });
});

app.get('/historico/:userId', (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT 
      tipo,
      ticker,
      quantidade,
      valor,
      created_at
    FROM transactions
    WHERE user_id = ? AND tipo != 'dividendo'
    ORDER BY created_at DESC
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) {
      console.error('Erro ao buscar histórico:', err.message);
      return res.status(500).json({ message: 'Erro ao buscar histórico.' });
    }

    res.status(200).json(rows);
  });
});


app.post('/registrar-dividendo', (req, res) => {
  const { userId, ticker, quantidade, valor } = req.body;

  if (!userId || !ticker || quantidade <= 0 || valor <= 0) {
    return res.status(400).json({ message: 'Dados inválidos para registrar dividendo.' });
  }

  const registrarDividendoSql = `
    INSERT INTO dividends (user_id, ticker, quantidade, valor)
    VALUES (?, ?, ?, ?)
  `;
  const registrarTransacaoSql = `
    INSERT INTO transactions (user_id, tipo, ticker, quantidade, valor)
    VALUES (?, 'dividendo', ?, ?, ?)
  `;

  db.serialize(() => {
    db.run(registrarDividendoSql, [userId, ticker, quantidade, valor]);
    db.run(registrarTransacaoSql, [userId, ticker, quantidade, valor], function (err) {
      if (err) {
        console.error('Erro ao registrar dividendo:', err.message);
        return res.status(500).json({ message: 'Erro ao registrar dividendo.' });
      }

      res.status(200).json({
        message: 'Dividendo registrado com sucesso.',
        id: this.lastID,
        ticker,
        valor,
      });
    });
  });
});


app.post('/registrar-transacao', (req, res) => {
  const { userId, tipo, ticker, quantidade, valor } = req.body;

  if (!userId || !tipo || !valor) {
    return res.status(400).json({ message: 'Dados inválidos para registrar transação.' });
  }

  const sql = `
    INSERT INTO transactions (user_id, tipo, ticker, quantidade, valor, created_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
  `;

  db.run(sql, [userId, tipo, ticker, quantidade, valor], function (err) {
    if (err) {
      console.error('Erro ao registrar transação:', err.message);
      return res.status(500).json({ message: 'Erro ao registrar transação.' });
    }

    res.status(200).json({
      message: 'Transação registrada com sucesso.',
      ticker: ticker,
      valor: valor,
    });
  });
});

app.get('/dividendos/:userId', (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT ticker, quantidade, valor, created_at
    FROM dividends
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) {
      console.error('Erro ao buscar dividendos:', err.message);
      return res.status(500).json({ message: 'Erro ao buscar dividendos.' });
    }

    res.status(200).json(rows);
  });
});
