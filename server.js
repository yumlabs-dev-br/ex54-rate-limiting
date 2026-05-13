const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();
app.use(express.json());

// TODO: Configure dois rate limiters:
// 1. Geral: max 100 req/min por IP (todas as rotas)
// 2. Login: max 5 req/15min por IP (apenas POST /auth/login)
// Resposta 429 deve incluir header Retry-After

app.post('/auth/login', (req, res) => {
  res.json({ token: 'fake-token' });
});

app.get('/dados', (req, res) => {
  res.json({ dados: 'ok' });
});

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
