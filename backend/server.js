import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
app.use(cors());
app.use(express.json());

const db = await open({
  filename: "./db.sqlite",
  driver: sqlite3.Database
});

await db.exec(`
  CREATE TABLE IF NOT EXISTS gastos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    valor REAL NOT NULL,
    categoria TEXT NOT NULL
  );
`);

app.post("/gastos", async (req, res) => {
  const { nome, valor, categoria } = req.body;
  const result = await db.run(
    "INSERT INTO gastos (nome, valor, categoria) VALUES (?, ?, ?)",
    [nome, valor, categoria]
  );
  res.json({ id: result.lastID, nome, valor, categoria });
});

app.get("/gastos", async (_req, res) => {
  const rows = await db.all("SELECT * FROM gastos");
  res.json(rows);
});

app.put("/gastos/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, valor, categoria } = req.body;
  await db.run(
    "UPDATE gastos SET nome=?, valor=?, categoria=? WHERE id=?",
    [nome, valor, categoria, id]
  );
  res.json({ id, nome, valor, categoria });
});

app.delete("/gastos/:id", async (req, res) => {
  const { id } = req.params;
  await db.run("DELETE FROM gastos WHERE id=?", id);
  res.json({ success: true });
});

const PORT = 3000;
app.listen(PORT, () => console.log("API rodando na porta " + PORT));
