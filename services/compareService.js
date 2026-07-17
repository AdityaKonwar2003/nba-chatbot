const { getPlayer } = require("./playerSummaryService");

function comparePlayers(player1Name, player2Name) {

    const player1 = getPlayer(player1Name);
    const player2 = getPlayer(player2Name);

    if (!player1 || !player2) {
        return null;
    }

    let score1 = 0;
    let score2 = 0;

    const comparison = {};

    function compare(field, label) {

        if (player1[field] > player2[field]) {

            comparison[label] = player1.player;
            score1++;

        } else if (player2[field] > player1[field]) {

            comparison[label] = player2.player;
            score2++;

        } else {

            comparison[label] = "Tie";

        }

    }

    compare("ppg", "Points Per Game");
    compare("apg", "Assists Per Game");
    compare("rpg", "Rebounds Per Game");

    compare("fg", "Field Goal %");
    compare("three", "3PT %");
    compare("ft", "Free Throw %");

    compare("highestPoints", "Highest Scoring Game");
    compare("highestAssists", "Highest Assists");
    compare("highestRebounds", "Highest Rebounds");

    compare("winPercentage", "Win Percentage");

    compare("doubleDoubles", "Double Doubles");
    compare("tripleDoubles", "Triple Doubles");

    compare("homePPG", "Home PPG");
    compare("awayPPG", "Away PPG");

    compare("playoffPPG", "Playoff PPG");

    let winner = "Tie";

    if (score1 > score2)
        winner = player1.player;

    if (score2 > score1)
        winner = player2.player;

    return {

        player1,

        player2,

        comparison,

        summary: {

            winner,

            score: `${score1} - ${score2}`,

            verdict:
                winner === "Tie"

                ? "Both players have very similar statistical performances."

                : `${winner} has the stronger overall statistical profile based on the available dataset.`

        }

    };

}

module.exports = {

    comparePlayers

};