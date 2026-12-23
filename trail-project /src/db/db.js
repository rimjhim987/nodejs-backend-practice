const mongoose = require('mongoose');

async function connectDB() {
    //connec surver to db
    await mongoose.connect("mongodb+srv://node:Mw5JHRl5sjX7IEmR@node-practice.xoex328.mongodb.net/halley");

    console.log('Connected to MongoDB');

}
module.exports = connectDB;