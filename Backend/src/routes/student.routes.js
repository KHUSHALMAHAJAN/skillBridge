const express = require('express')


const studentController = require('../controllers/student.controller.js')

const route = express.Router()



route.post('/register',
    studentController.registerstudent
)

route.post('/login',
    studentController.loginStudent
)

module.exports = route