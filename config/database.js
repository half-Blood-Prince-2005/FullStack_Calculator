const mongoose = require("mongoose");
require("dotenv").config();

const connectWithDb = async () => {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("DB connected successfully");
};

module.exports = connectWithDb;
