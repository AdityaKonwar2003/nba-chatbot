const { getPlayerSummary } = require("../utils/playerSummary");

function getPlayer(playerName) {

    const player = getPlayerSummary(playerName);

    if (!player) {

        return null;

    }

    return {

        // ===========================
        // Basic Information
        // ===========================

        player: player.basic.player,

        team: player.basic.team,

        position: player.basic.position,

        games: player.basic.games,

        // ===========================
        // Averages
        // ===========================

        ppg: player.averages.ppg,

        apg: player.averages.apg,

        rpg: player.averages.rpg,

        fg: player.averages.fg,

        three: player.averages.three,

        ft: player.averages.ft,

        // ===========================
        // Records
        // ===========================

        highestPoints: player.records.highestPoints,

        highestAssists: player.records.highestAssists,

        highestRebounds: player.records.highestRebounds,

        mostMinutes: player.records.mostMinutes,

        // ===========================
        // Season
        // ===========================

        wins: player.season.wins,

        losses: player.season.losses,

        winPercentage: player.season.winPercentage,

        // ===========================
        // Splits
        // ===========================

        homePPG: player.splits.homePPG,

        awayPPG: player.splits.awayPPG,

        playoffPPG: player.splits.playoffPPG,

        regularPPG: player.splits.regularPPG,

        // ===========================
        // Achievements
        // ===========================

        doubleDoubles: player.achievements.doubleDoubles,

        tripleDoubles: player.achievements.tripleDoubles,

        // ===========================
        // Games
        // ===========================

        latestGame: player.latestGame,

        lastFiveGames: player.lastFiveGames

    };

}

module.exports = {

    getPlayer

};