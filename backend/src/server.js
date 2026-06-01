// server.js
const express = require('express');
const cors = require('cors');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = 5000;

// Global Middleware Pipelines
app.use(cors()); // Permits cross-origin interactions between your frontend and backend ports
app.use(express.json()); // Parses clean incoming request JSON payloads

// Root Routing Binding Framework
app.use('/api/tasks', tasksRouter);

// Catch-all route mapping verification handler
app.use((req, res) => {
    res.status(404).json({ error: "Resource Route Path context mapping error." });
});

// Fire up deployment interface listener loop
app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(` DECODELABS INTERNAL ENGINE RUNNING SUCCESSFULLY   `);
    console.log(` Server Status: ACTIVE | Port Target: ${PORT}         `);
    console.log(` Endpoint Route Mapping Pool: http://localhost:${PORT}/api/tasks `);
    console.log(`===================================================`);
});