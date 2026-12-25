const path = require("path");
const express = require("express");
const db = require("./db");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));
// GET: Retrieve all bugs
app.get("/api/bugs", (req, res) => {

    const sql = "SELECT * FROM bugs";

    db.query(sql, (error, results) => {

        if (error) {
            return res.status(500).json({
                message: "Failed to retrieve bugs"
            });
        }

        res.json(results);

    });

});

// POST: Create a new bug
app.post("/api/bugs", (req, res) => {

    const { title, priority } = req.body;

    // Validate bug title
    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
            message: "Bug title is required"
        });
    }

    // Validate priority
    const allowedPriorities = ["Low", "Medium", "High"];

    if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
            message: "Invalid priority. Choose Low, Medium, or High."
        });
    }

    const sql = "INSERT INTO bugs (title, priority) VALUES (?, ?)";

    db.query(sql, [title.trim(), priority], (error, result) => {

        if (error) {
            return res.status(500).json({
                message: "Failed to create bug"
            });
        }

        res.status(201).json({
            message: "Bug created successfully",
            bugId: result.insertId
        });

    });

});

// PUT: Update bug status
app.put("/api/bugs/:id", (req, res) => {

    const bugId = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isInteger(bugId) || bugId <= 0) {
        return res.status(400).json({
            message: "Invalid bug ID"
        });
    }

    const allowedStatuses = ["Open", "In Progress", "Fixed"];

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    const sql = "UPDATE bugs SET status = ? WHERE id = ?";

    db.query(sql, [status, bugId], (error, result) => {

        if (error) {
            return res.status(500).json({
                message: "Failed to update bug"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Bug not found"
            });
        }

        res.json({
            message: "Bug status updated successfully"
        });

    });

});

// DELETE: Delete a bug
app.delete("/api/bugs/:id", (req, res) => {

    const bugId = Number(req.params.id);

    if (!Number.isInteger(bugId) || bugId <= 0) {
        return res.status(400).json({
            message: "Invalid bug ID"
        });
    }

    const sql = "DELETE FROM bugs WHERE id = ?";

    db.query(sql, [bugId], (error, result) => {

        if (error) {
            return res.status(500).json({
                message: "Failed to delete bug"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Bug not found"
            });
        }

        res.json({
            message: "Bug deleted successfully"
        });

    });

});

// Start server
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
