const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

const app = express();
app.use(cors());
app.use(express.json());

let db;

// Conecta e cria o cofre
(async () => {
    db = await open({ filename: './banco.sqlite', driver: sqlite3.Database });
    await db.exec('CREATE TABLE IF NOT EXISTS tarefas (id INTEGER PRIMARY KEY AUTOINCREMENT, texto TEXT)');
    console.log('Cofre (Banco de Dados) pronto!');
})();

// Mostra o que tem no cofre
app.get('/tarefas', async (req, res) => {
    const tarefasSalvas = await db.all('SELECT * FROM tarefas');
    res.json(tarefasSalvas);
});

// Guarda algo novo no cofre
app.post('/tarefas', async (req, res) => {
    const resultado = await db.run('INSERT INTO tarefas (texto) VALUES (?)', [req.body.texto]);
    res.json({ id: resultado.lastID, texto: req.body.texto });
});

app.listen(3000, () => {
    console.log('Cérebro ligado na porta 3000!');
});