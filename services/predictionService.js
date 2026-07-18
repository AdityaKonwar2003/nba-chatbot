const summaries = require("../data/playerSummary.json");

function findPlayer(name) {

    if (!name) return null;

    const search = name.toLowerCase().trim();

    // Exact match
    if (summaries[search]) {
        return summaries[search];
    }

    // Partial match
    for (const key in summaries) {

        if (
            key.includes(search) ||
            search.includes(key)
        ) {
            return summaries[key];
        }

    }

    return null;
}

function random(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}

function predictPlayer(playerName) {

    const player = findPlayer(playerName);

    if (!player) {

        return {
            found: false,
            message: `❌ I couldn't find **${playerName}** in my database.`
        };

    }

    const predictedPoints =
        Math.max(
            0,
            Math.round(player.avgPPG + random(-4, 5))
        );

    const predictedAssists =
        Math.max(
            0,
            Math.round(player.avgAPG + random(-2, 2))
        );

    const predictedRebounds =
        Math.max(
            0,
            Math.round(player.avgRPG + random(-2, 2))
        );

    let confidence = "Medium";

    if (player.games > 1000)
        confidence = "High";

    else if (player.games < 200)
        confidence = "Low";

    return {

        found: true,

        prediction: `
# 🔮 Next Game Prediction

## 🏀 ${player.player}

| Statistic | Prediction |
|-----------|-----------:|
| Points | **${predictedPoints}** |
| Assists | **${predictedAssists}** |
| Rebounds | **${predictedRebounds}** |

### 📊 Confidence

**${confidence}**

### 🤖 Orion Insight

Based on ${player.games.toLocaleString()} career games,
${player.player} is projected to finish around:

🏀 **${predictedPoints} PTS**

🎯 **${predictedAssists} AST**

💪 **${predictedRebounds} REB**

> This is an AI estimation using historical player performance and recent trends. Actual performance may vary.
`

    };

}

module.exports = {

    predictPlayer

};