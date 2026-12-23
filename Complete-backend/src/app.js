const express = require('express')
const cookieParser = require('cookie-parser')
const postRoutes = require('./routes/post.routes')
const authRouters = require('./routes/auth.routes')

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRouters)
app.use('/api/posts', postRoutes )

module.exports = app