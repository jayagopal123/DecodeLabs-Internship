// routes/tasks.js
const express = require('express');
const router = express.Router();

// In-Memory Database Pool (Stateless execution layer simulation)
let tasksPool = [
    {
        id: 1,
        title: "Pillar 3 Semantic Mapping",
        description: "Enforce layout landmarks across structural boundaries to secure optimal WCAG contrast rules."
    },
    {
        id: 2,
        title: "RESTful Payload Ingestion",
        description: "Configure an isolated validation gatekeeper to block missing payload segments at server borders."
    }
];

// 1. DATA RETRIEVAL (GET /api/tasks)
router.get('/', (req, res) => {
    try {
        // Return 200 OK with the persistence records array
        return res.status(200).json(tasksPool);
    } catch (error) {
        return res.status(500).json({ error: "Internal processing error in retrieval layer." });
    }
});

// 2. DATA INGESTION & VALIDATION (POST /api/tasks)
router.post('/', (req, res) => {
    const { title, description } = req.body;

    // Gatekeeper Validation Rules (Syntactic & Semantic checks)
    if (!title || !description) {
        return res.status(400).json({ 
            error: "Validation Failed: Both 'title' and 'description' are mandatory parameters." 
        });
    }

    if (typeof title !== 'string' || typeof description !== 'string') {
        return res.status(400).json({ 
            error: "Validation Failed: Input fields must strictly contain text string format values." 
        });
    }

    if (title.trim() === "" || description.trim() === "") {
        return res.status(400).json({ 
            error: "Validation Failed: Payload parameters cannot look like empty whitespace fields." 
        });
    }

    // Allocate structural data block
    const newTask = {
        id: tasksPool.length + 1,
        title: title.trim(),
        description: description.trim()
    };

    // Push into persistence layer pool
    tasksPool.push(newTask);

    // Return 201 Created standard status payload response
    return res.status(201).json(newTask);
});

module.exports = router;