const express = require("express")
const cors = require('cors')
const studentRoutes = require('./routes/student.routes.js')
const app = express()

app.use(cors({
    origin: 'http://127.0.0.1:5500'
}))

app.use(express.json())




app.use('/api/student/',studentRoutes)



module.exports = app