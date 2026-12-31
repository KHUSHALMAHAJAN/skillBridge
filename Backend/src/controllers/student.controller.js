const bcrypt = require('bcryptjs')
const userModel = require('../modules/user.module.js')

const mongoose = require('mongoose')

console.log("MongoDB connection state:", mongoose.connection.readyState)

async function registerstudent(req,res){
    const{username,email,role,password} = req.body
    const hash = await bcrypt.hash(password,10)
    const user = await userModel.create({
        username,
        email,
        role,
        password:hash
    })
    res.status(201).json({
        message : "add user",
        user
    })
}


async function loginStudent(req,res){
    const {email,password} = req.body
    const user = userModel.find({
        email : email
    })
    res.status(200).json({
        message : "find user",
        user
    })
}

module.exports = {registerstudent,loginStudent}