const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    Title:{ type: String, required: true },
    Description:{ type: String, required: true },
    Status:{ type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
    DueDate:{ type: Date, required: true },
    createAt:{ type: Date, default: Date.now },
    UpdatedAt:{ type: Date, default: Date.now },
    Category:{ type: String, required: true },
    Priority:{ type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    UserId:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
})
const Task = mongoose.model('Task', taskSchema);
module.exports = Task;

