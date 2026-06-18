const mongoose = require("mongoose");

const connectdb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/cricketdb");
        console.log("DB Connected");
    } catch(err) {
        console.log(err);
    }
};

module.exports = connectdb;