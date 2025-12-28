const express = require('express');
const router = express.Router();
const { createTask , GetTasks, GetAllTasks, GetTaskById, UpdateTasks ,DeleteTasks } = require('../Controller/Tasks');
const { verifyToken, AllowRole } = require('../Middlewares/GenerteToken');

//Create Task
router.post('/create', verifyToken, AllowRole('admin', 'user'), createTask);

//Get Tasks for a particular user
router.get('/', verifyToken, AllowRole('admin', 'user'), GetTasks);

//Get All Tasks (Admin only)
router.get('/admin', verifyToken, AllowRole('admin'), GetAllTasks);

router.get('/:id', verifyToken, AllowRole('admin','user'), GetTaskById);

//Update Task
router.put('/update/:id', verifyToken, AllowRole('admin', 'user'), UpdateTasks);

//Delete Task
router.delete('/delete/:id', verifyToken, AllowRole('admin', 'user'), DeleteTasks);

module.exports = router;