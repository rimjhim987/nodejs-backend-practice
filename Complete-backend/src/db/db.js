const mongoose = require('mongoose')

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)

        console.log("database connceted successfully")
    }
    catch(err){
        console.log("Database conncetion err" , err)
    }
    
}

module.exports = connectDB