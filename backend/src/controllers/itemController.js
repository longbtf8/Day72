const itemService = require("../services/itemService.js");
const redis = require("../../lib/redis.js");

exports.getItems = async (req, res) => {
  try {
    const cacheKey = "items::getAll";
    const cached = await redis.get(cacheKey);

    if (cached) {
      const items = JSON.parse(cached);
      return res.json(items);
    }

    const items = await itemService.getAllItems();
    await redis.set(cacheKey, JSON.stringify(items));
    res.json(items);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to fetch items" });
  }
};

exports.createItem = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }
    const newItem = await itemService.createItem(name);
    await redis.del("items::getAll");
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: "Failed to create item" });
  }
};

exports.getItem = async (req, res) => {
  try {
    const { id } = req.params;
    const key = `items::getDetail::${id}`;
    const cached = await redis.get(key);
    if (cached) {
      const item = JSON.parse(cached);
      return res.json(item);
    }
    const item = await itemService.getItemById(id);

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    redis.set(key, JSON.stringify(item), { EX: 10 });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch item" });
  }
};
