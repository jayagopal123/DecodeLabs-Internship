const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        return res.status(200).json(tasks);
    } catch (error) {
        return res.status(500).json({ error: "Internal processing error in database retrieval layer." });
    }
});

router.post('/', async (req, res) => {
    try {
        const { title, description } = req.body;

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

        const newTask = new Task({
            title: title.trim(),
            description: description.trim()
        });

        await newTask.save();
        return res.status(201).json(newTask);
    } catch (error) {
        return res.status(500).json({ error: "Internal processing error during database persistence." });
    }
});

module.exports = router;