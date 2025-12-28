const Task = require('../Models/Task'); 


// Create a new task
const createTask = async (req, res) => {
    try {
        const UserId = req.user._id;
        const { Title, Description, Status,DueDate,Category, Priority} = req.body;

        const newTask = new Task({Title, Description, Status, DueDate,Category, Priority, UserId});
        await newTask.save();
        res.status(201).json({message: 'Task created successfully', task: newTask});
    }
    catch (err) {
        res.status(500).json({message: 'Server Error', err});
    }
}

// Get all tasks for user
const GetTasks = async (req, res) => {
    try{
    const userId = req.user._id;
    const isAdmin = req.user.Role === 'admin';
    const search = req.query.search?.trim();

    let query = [];
    // Normal users: filter by their UserId
    if (!isAdmin) {
        query.push({ UserId: userId });
    }
    // Add search if exists
    if (search) {
        query.push({
        $or: [
        { Title: { $regex: search, $options: 'i' } },
        { Description: { $regex: search, $options: 'i' } },
        { Category: { $regex: search, $options: 'i' } },
        { Status: { $regex: search, $options: 'i' } },
        ]
    });
    }
    
    // Final query
    const Query = query.length > 0 ? { $and: query } : {};

    const task  = await Task.find(Query).sort({ DueDate: 1 });

    res.status(200).json({
    message: "Filtered Tasks",
    count: task.length,
    tasks: task
    });
    }
    catch(err){
        res.status(500).json({message: 'Server Error', err});
    }

}

//Get All tasks for admin 
const GetAllTasks = async (req, res) => {
    try{

        const tasks = await Task.find();
        //if no tasks found
        if(!tasks||tasks.length === 0){
            return res.status(404).json({message: 'No tasks found'});
        }
        res.status(200).json({message: "All tasks", tasks});
    }
    catch(err){
    res.status(500).json({message: 'Server Error', err});
    }
}
//get a single tasks
const GetTaskById = async (req, res) => {
    try{
        const taskId = req.params.id;
        const tasks = await Task.findById(taskId);

        if(!tasks){
            return res.status(404).json({message: 'No tasks found'});
        }

        if(!tasks.UserId.equals(req.user._id) && req.user.Role !== 'admin'){
            return res.status(403).json({message: 'You are not authorized to view this task'});
        }

        res.status(200).json({message: 'Task found successfully', task: tasks});

    }
    catch(err){
        res.status(500).json({message: 'Server Error', err});
    }
}

const UpdateTasks = async (req, res) => {
        try{
            const taskId = req.params.id;
            const tasks = await Task.findById(taskId);
            
            const isOwner = tasks.UserId.equals(req.user._id);
            const isAdmin = req.user.Role === 'admin';

            if(!isOwner && !isAdmin){
                return res.status(403).json({message: 'You are not authorized to update this task'});
            }
            //if no tasks found
            if(!tasks){
                return res.status(404).json({message: 'No tasks found'});}

            const { Title, Description, Status,DueDate,Category, Priority} = req.body;
            const updatedTask = await Task.findByIdAndUpdate(taskId, {Title, Description, Status,DueDate,Category, Priority}, {new: true});
    
            res.status(200).json({message: 'Task updated successfully', task: updatedTask});
        }
        catch(err){
        res.status(500).json({message: 'Server Error', err});
        }
}

const DeleteTasks = async (req, res) => {
    try{
        const taskId = req.params.id;
        const tasks = await Task.findById(taskId);

        if(!tasks){
            return res.status(404).json({message: 'No tasks found'});}

        const isOwner = tasks.UserId.equals(req.user._id);
        const isAdmin = req.user.Role === 'admin';

        if(!isOwner && !isAdmin){
            return res.status(403).json({message: 'You are not authorized to delete this task'});
            }
            //if no tasks found
        await Task.findByIdAndDelete(taskId);
        res.status(200).json({message: 'Task deleted successfully'});

    }
    catch(err){
        res.status(500).json({message: 'Server Error', err});
    }
}


module.exports = { createTask, GetTasks, GetAllTasks, GetTaskById, UpdateTasks, DeleteTasks };

