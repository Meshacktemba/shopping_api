const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve static files from "public" folder
app.use(express.static("public"));

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "shoppingdb"
});

db.connect(err => {
    if (err) {
        console.error("MySQL connection error:", err);
        process.exit(1);
    }
    console.log("✅ MySQL Connected...");
});

// CREATE - Add new shopping item with bought status
app.post("/items", (req, res) => {
    const { name, quantity, bought } = req.body;
    const sql = "INSERT INTO shopping_list (name, quantity, bought) VALUES (?, ?, ?)";
    db.query(sql, [name, quantity, bought], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "Item added", id: result.insertId });
    });
});

// READ - Get all items
app.get("/items", (req, res) => {
    db.query("SELECT * FROM shopping_list", (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
    });
});

// UPDATE - Update an item by id
app.put("/items/:id", (req, res) => {
    const { id } = req.params;
    const { name, quantity, bought } = req.body;
    const sql = "UPDATE shopping_list SET name=?, quantity=?, bought=? WHERE id=?";
    db.query(sql, [name, quantity, bought, id], (err) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "Item updated" });
    });
});

// DELETE - Remove item by id
app.delete("/items/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM shopping_list WHERE id=?", [id], (err) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "Item deleted" });
    });
});

// Start the server
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
