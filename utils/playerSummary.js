const fs = require("fs");
const path = require("path");

const summary = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, "../data/playerSummary.json"),
        "utf8"
    )
);

function getPlayerSummary(message) {

    const text = message.toLowerCase();

    // First: exact full-name match
    for (const key in summary) {

        const player = summary[key];

        const fullName = player.basic.player.toLowerCase();

        if (text.includes(fullName)) {

            return player;

        }

    }

    // Second: last-name match only
    for (const key in summary) {

        const player = summary[key];

        const parts = player.basic.player.toLowerCase().split(" ");

        const lastName = parts[parts.length - 1];

        if (text.includes(lastName)) {

            return player;

        }

    }

    return null;

}
function getAllPlayers() {

    return Object.values(summary);

}

module.exports = {

    getPlayerSummary,

    getAllPlayers

};