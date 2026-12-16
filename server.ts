import express from 'express';
import { createPool } from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MySQL Connection Pool (Locaweb)
const pool = createPool({
  host: process.env.DB_HOST || '179.188.16.32',
  user: process.env.DB_USER || 'sigeca_campsa',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sigeca_campsa',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function startServer() {
  const app = express();
  app.use(express.json());

  // --- Health Check / Connection Test ---
  app.get('/api/health', async (req, res) => {
    try {
      const [rows]: any = await pool.query('SELECT 1 as connected');
      res.json({
        status: 'online',
        database: 'Locaweb MySQL',
        connected: rows[0].connected === 1,
        timestamp: new Date().toISOString()
      });
    } catch (error: any) {
      console.error('Falha na conexão com o MySQL da Locaweb:', error);
      res.status(500).json({
        status: 'error',
        database: 'Locaweb MySQL',
        connected: false,
        error: error.message
      });
    }
  });

  // --- API Endpoints connected to MySQL ---

  // 1. Usuarios
  app.get('/api/usuarios', async (req, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM usuarios WHERE ativo = 1');
      res.json(rows);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/usuarios', async (req, res) => {
    try {
      const { nome, email, senha_hash, cargo, perfil } = req.body;
      const [result]: any = await pool.query(
        'INSERT INTO usuarios (nome, email, senha_hash, cargo, perfil, ativo) VALUES (?, ?, ?, ?, ?, 1)',
        [nome, email, senha_hash || 'default_hash', cargo, perfil]
      );
      res.json({ id: result.insertId, success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete('/api/usuarios/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await pool.query('UPDATE usuarios SET ativo = 0 WHERE id_usuario = ?', [id]);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 2. Atendidos
  app.get('/api/atendidos', async (req, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM atendidos ORDER BY id_atendido DESC');
      res.json(rows);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/atendidos', async (req, res) => {
    try {
      const { nome_completo, cpf, data_nascimento, telefone, email, programa_participante, turma_sala } = req.body;
      const [result]: any = await pool.query(
        'INSERT INTO atendidos (nome_completo, cpf, data_nascimento, telefone, email, programa_participante, turma_sala, status) VALUES (?, ?, ?, ?, ?, ?, ?, "Ativo")',
        [nome_completo, cpf, data_nascimento, telefone, email, programa_participante, turma_sala]
      );
      res.json({ id: result.insertId, success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 3. Logs de Auditoria LGPD
  app.get('/api/logs', async (req, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM logs_auditoria ORDER BY data_hora DESC LIMIT 100');
      res.json(rows);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/logs', async (req, res) => {
    try {
      const { usuario_nome, usuario_perfil, modulo, operacao, detalhes, ip_origem } = req.body;
      await pool.query(
        'INSERT INTO logs_auditoria (usuario_nome, usuario_perfil, modulo, operacao, detalhes, ip_origem) VALUES (?, ?, ?, ?, ?, ?)',
        [usuario_nome, usuario_perfil, modulo, operacao, detalhes, ip_origem || '127.0.0.1']
      );
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // --- Vite Dev Middleware or Static Production ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SIGECA Backend rodando na porta ${PORT} conectado ao MySQL da Locaweb`);
  });
}

startServer();
