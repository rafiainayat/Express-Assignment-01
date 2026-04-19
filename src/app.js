import express from "express";

const app = express();

app.use(express.json());

let items = [
  { id: 1, name: "Notebook", description: "A ruled notebook" },
  { id: 2, name: "Pen", description: "Blue ink pen" }
];

let nextId = 3;

app.get("/", (req, res) => {
  res.json({
    message: "Express CRUD API is running",
    endpoints: {
      getAll: "GET /api/items",
      getOne: "GET /api/items/:id",
      create: "POST /api/items",
      update: "PUT /api/items/:id",
      delete: "DELETE /api/items/:id"
    }
  });
});

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

app.post("/api/items", (req, res) => {
  const { name, description } = req.body;

  if (!name || !description) {
    return res
      .status(400)
      .json({ message: "Both name and description are required" });
  }

  const newItem = {
    id: nextId++,
    name,
    description
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, description } = req.body;
  const itemIndex = items.findIndex((entry) => entry.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  if (!name || !description) {
    return res
      .status(400)
      .json({ message: "Both name and description are required" });
  }

  items[itemIndex] = {
    id,
    name,
    description
  };

  res.json(items[itemIndex]);
});

app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const itemIndex = items.findIndex((entry) => entry.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  const deletedItem = items[itemIndex];
  items.splice(itemIndex, 1);

  res.json({
    message: "Item deleted successfully",
    deletedItem
  });
});

export default app;
