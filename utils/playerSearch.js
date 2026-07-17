const fs = require("fs");
const path = require("path");

const summary = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, "../data/playerSummary.json"),
        "utf8"
    )
);

async function searchPlayer(playerName) {

    const search = playerName.toLowerCase();

    const results = [];

    for (const key in summary) {

        const player = summary[key];

        const fullName = player.basic.player.toLowerCase();

        if (
            fullName.includes(search) ||
            key.includes(search)
        ) {
            results.push(player);
        }
    }

    return results;
}

module.exports = {
    searchPlayer
};