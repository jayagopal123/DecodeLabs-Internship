require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/Task3_Jayagopal');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/tasks', tasksRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Resource Route Path context mapping error." });
});

app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(` DECODELABS INTERNAL ENGINE RUNNING SUCCESSFULLY   `);
    console.log(` Server Status: ACTIVE | Port Target: ${PORT}         `);
    console.log(` Endpoint Route Mapping Pool: http://localhost:${PORT}/api/tasks `);
    console.log(`===================================================`);
});