const express = require("express");
const app = express();
const PORT = 3000;


app.use(express.json());

const items = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.send("Mock server is running");
});

app.get("/about", (req, res) => {
  res.send("Mock server is running About");
});

app.get("/items", (req, res) => {
  const { id } = req.query || {};
  if (id !== undefined) {
    const idNum = parseInt(id, 10);
    if (Number.isNaN(idNum)) {
      return res.status(400).json({ error: "Invalid 'id' query parameter" });
    }
    const item = items.find((i) => i.id === idNum);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    return res.json(item);
  }
  return res.json(items);
});


app.post("/items", (req, res) => {
  const { name, description } = req.body || {};
  if (!name) {
    return res.status(400).json({ error: "Missing 'name' field" });
  }
  const item = { id: nextId++, name, description: description || "" };
  items.push(item);
  return res.status(201).json(item);
});

app.use((req, res) => {
  res.status(404).send("Can not find");
});

app.listen(PORT, () =>{
  console.log(`Mock server running at http://localhost:${PORT}`);
});