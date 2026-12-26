const express = require('express')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/user.routes')
const taskRouter = require('./routes/task.routes')

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRoutes);
app.use('/api/task', taskRouter);


module.exports = app