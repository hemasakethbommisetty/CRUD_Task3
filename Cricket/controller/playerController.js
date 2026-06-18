const Player = require("../model/playerModel");

exports.addPlayer = async(req,res)=>{
    try{

        const player = await Player.create({
            name:req.body.name,
            team:req.body.team,
            runs:req.body.runs,
            wickets:req.body.wickets
        });

        res.status(201).json({
            message:"Player Added",
            player
        });

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

exports.getAllPlayers = async(req,res)=>{
    try{

        const players = await Player.find();

        res.status(200).json({
            message:"All Players",
            players
        });

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

exports.getSinglePlayer = async(req,res)=>{
    try{

        const player = await Player.findById(req.params.id);

        res.status(200).json({
            player
        });

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

exports.updatePlayer = async(req,res)=>{
    try{

        const player = await Player.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.status(200).json({
            message:"Player Updated",
            player
        });

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};

exports.deletePlayer = async(req,res)=>{
    try{

        await Player.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message:"Player Deleted"
        });

    }catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};