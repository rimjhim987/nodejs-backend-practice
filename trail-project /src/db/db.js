const mongoose = require('mongoose');

async function connectDB() {
    //connec surver to db
    await mongoose.connect(process.env.MONGO_URI);

    console.log('Connected to MongoDB');

}
module.exports = connectDB;