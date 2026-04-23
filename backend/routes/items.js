const express = require("express");
const Item = require("../models/Item");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Add item
router.post("/", async (req, res) => {
  try {
    const item = new Item(req.body); // ✅ FIXED
    await item.save();
    res.send(item);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding item");
  }
});
// Get all items
router.get("/", async (req, res) => {
  const items = await Item.find();
  res.send(items);
});

// Get by ID
router.get("/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.send(item);
});

// Update
router.put("/:id", auth, async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.send(item);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// Search
router.get("/search/:name", async (req, res) => {
  const items = await Item.find({ itemName: { $regex: req.params.name, $options: "i" } });
  res.send(items);
});

module.exports = router;