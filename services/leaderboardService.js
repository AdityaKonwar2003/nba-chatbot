const { getAllPlayers } = require("../utils/playerSummary");

function sortPlayers(field, limit = 10) {

    return getAllPlayers()

        .sort((a, b) => {

            const aValue = field(a);
            const bValue = field(b);

            return bValue - aValue;

        })

        .slice(0, limit);

}

// ==========================
// Scoring
// ==========================

function topScorers(limit = 10) {

    return sortPlayers(player => player.averages.ppg, limit);

}

// ==========================
// Assists
// ==========================

function topAssists(limit = 10) {

    return sortPlayers(player => player.averages.apg, limit);

}

// ==========================
// Rebounds
// ==========================

function topRebounders(limit = 10) {

    return sortPlayers(player => player.averages.rpg, limit);

}

// ==========================
// Shooting
// ==========================

function topFG(limit = 10) {

    return sortPlayers(player => player.averages.fg, limit);

}

function topThree(limit = 10) {

    return sortPlayers(player => player.averages.three, limit);

}

function topFT(limit = 10) {

    return sortPlayers(player => player.averages.ft, limit);

}

// ==========================
// Records
// ==========================

function highestPoints(limit = 10) {

    return sortPlayers(player => player.records.highestPoints, limit);

}

function highestAssists(limit = 10) {

    return sortPlayers(player => player.records.highestAssists, limit);

}

function highestRebounds(limit = 10) {

    return sortPlayers(player => player.records.highestRebounds, limit);

}

// ==========================
// Season
// ==========================

function highestWinPercentage(limit = 10) {

    return sortPlayers(player => player.season.winPercentage, limit);

}

// ==========================
// Achievements
// ==========================

function mostDoubleDoubles(limit = 10) {

    return sortPlayers(player => player.achievements.doubleDoubles, limit);

}

function mostTripleDoubles(limit = 10) {

    return sortPlayers(player => player.achievements.tripleDoubles, limit);

}

// ==========================
// Splits
// ==========================

function bestHomePlayers(limit = 10) {

    return sortPlayers(player => player.splits.homePPG, limit);

}

function bestAwayPlayers(limit = 10) {

    return sortPlayers(player => player.splits.awayPPG, limit);

}

function bestPlayoffPlayers(limit = 10) {

    return sortPlayers(player => player.splits.playoffPPG, limit);

}

module.exports = {

    topScorers,

    topAssists,

    topRebounders,

    topFG,

    topThree,

    topFT,

    highestPoints,

    highestAssists,

    highestRebounds,

    highestWinPercentage,

    mostDoubleDoubles,

    mostTripleDoubles,

    bestHomePlayers,

    bestAwayPlayers,

    bestPlayoffPlayers

};