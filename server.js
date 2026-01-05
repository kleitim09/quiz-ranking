const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let ranking = [];

app.get("/", (req, res) => {
  res.send("API do ranking funcionando");
});

app.get("/ranking", (req, res) => {
  res.json(ranking);
});

app.post("/ranking", (req, res) => {
  const { name, score } = req.body;

  ranking.push({ name, score });

  ranking.sort((a, b) => b.score - a.score);

  res.json({ ok: true, ranking });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor rodando na porta", PORT));
