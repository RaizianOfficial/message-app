const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json()); // for JSON body
app.use(express.static(__dirname)); // serve html files

// ✅ GET all messages
app.get("/messages", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "File read error" });
    const messages = data ? JSON.parse(data) : [];
    res.json(messages);
  });
});

// ✅ POST new message
app.post("/messages", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Message required" });

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    let messages = data ? JSON.parse(data) : [];
    messages.push({ text, time: new Date().toISOString() });

    fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "File write error" });
      res.json({ success: true, message: "Message saved" });
    });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
