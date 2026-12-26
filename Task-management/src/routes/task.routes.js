const express = require('express')
const taskManagement = require('../controllers/task.controller')


const router = express.Router()

router.post('/', taskManagement.createTask)
router.get('/', taskManagement.getAllTasks)
router.get('/:id', taskManagement.getSingleTask)
router.put('/:id', taskManagement.updateTask)
router.delete('/:id', taskManagement.deleteTask)

module.exports = router

