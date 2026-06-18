const express = require("express");

const {
    addPlayer,
    getAllPlayers,
    getSinglePlayer,
    updatePlayer,
    deletePlayer
} = require("../controller/playerController");

const router = express.Router();

router.post("/add/player", addPlayer);

router.get("/players", getAllPlayers);

router.get("/player/:id", getSinglePlayer);

router.put("/player/:id", updatePlayer);

router.delete("/player/:id", deletePlayer);

module.exports = router;