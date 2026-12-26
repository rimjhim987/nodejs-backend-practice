const taskModel = require('../models/task.model')
const mongoose = require('mongoose')

async function createTask(req, res){
 try{
    const {title , description , priority , dueDate} = req.body;

    if (!title) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            })
        }

        const task = await taskModel.create({
            title,
            description,
            priority: priority || "medium",
            status: "pending",
            dueDate: dueDate || null
        })

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
}
catch(err){
    res.status(500).json({
            success: false,
            message: err.message
    })
}
}
async function getAllTasks(req, res) {
    try {
        const tasks = await taskModel.find()

        res.status(200).json({
            success: true,
            totalTasks: tasks.length,
            data: tasks
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

async function getSingleTask(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            })
        }

        const task = await taskModel.findById(id)

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        res.status(200).json({
            success: true,
            data: task
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

async function updateTask(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            })
        }

        const task = await taskModel.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

async function deleteTask(req, res) {
    try {
        const { id } = req.params

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            })
        }

        const task = await taskModel.findByIdAndDelete(id)

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}


module.exports = {
    createTask,
    getAllTasks,
    getSingleTask,
    updateTask,
    deleteTask
}