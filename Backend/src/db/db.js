const mongoose = require('mongoose')

async function connectdb(){
try{
    await mongoose.connect(process.env.MONGO_URL)
    console.log("connect db")
}
catch(error){
    console.log(error)
}
}
module.exports = connectdb