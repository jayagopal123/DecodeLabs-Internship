const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Validation Failed: 'title' is a mandatory parameter."],
        trim: true,
        minLength: [1, "Validation Failed: Title cannot be empty."]
    },
    description: {
        type: String,
        required: [true, "Validation Failed: 'description' is a mandatory parameter."],
        trim: true,
        minLength: [1, "Validation Failed: Description cannot be empty."]
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Task', TaskSchema);