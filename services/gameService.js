const { getPlayer } = require("./playerSummaryService");

function latestGame(playerName) {

    const player = getPlayer(playerName);

    if (!player) {
        return null;
    }

    return {
        player: player.player,
        latestGame: player.latestGame
    };

}

function highestScoringGame(playerName) {

    const player = getPlayer(playerName);

    if (!player) {
        return null;
    }

    return {

        player: player.player,

        highestPoints: player.highestPoints

    };

}

module.exports = {

    latestGame,

    highestScoringGame

};