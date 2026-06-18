const mongoose = require("mongoose");

const PlayerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    team:{
        type:String,
        required:true
    },
    runs:{
        type:Number,
        default:0
    },
    wickets:{
        type:Number,
        default:0
    }
});

module.exports = mongoose.model("Player", PlayerSchema);