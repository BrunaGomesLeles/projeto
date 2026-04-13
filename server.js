const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const PORT = 3000;
const COMENT = path.join(__dirname, 'db', 'coment.json'); // caminho pro arquivo de comentários


function readJSON(file){
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

function writeJSON(file, data){
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// rota para enviar comentário
app.post('/coment', (req, res) => {
  const { titulo, nome, comentario, nota } = req.body;

  if (!comentario || !nota) {
    return res.status(400).json({ message: "Preencha tudo!" });
  }

  const dados = readJSON(COMENT);

  dados.push({ titulo, nome, comentario, nota, real: true });

  writeJSON(COMENT, dados);

  res.json({ message: "Avaliação enviada!" });
});

// rota para buscar todos os comentários
app.get('/coment', (req, res) => {
  res.json(readJSON(COMENT));
});

// rota para limpar comentários de um filme específico
app.post('/coment/limpar', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) return res.status(400).json({ message: "Filme não especificado!" });

  const dados = readJSON(COMENT);
  const filtrados = dados.filter(c => c.titulo !== titulo && c.real); // mantém os comentários dos outros filmes
  writeJSON(COMENT, filtrados);

  res.json({ message: "Avaliações limpas!" });
});

// inicializar servidor
app.listen(PORT, () => {
  console.log(`Rodando em http://localhost:${PORT}`);
});