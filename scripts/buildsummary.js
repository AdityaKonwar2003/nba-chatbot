
function getPosition(pos) {

    const positions = {

        "PG": "Point Guard",

        "SG": "Shooting Guard",

        "SF": "Small Forward",

        "PF": "Power Forward",

        "C": "Center",

        "G": "Guard",

        "F": "Forward"

    };

    return positions[pos] || "Unknown";

}
const fs = require("fs");
const csv = require("csv-parser");
const path = require("path");

const players = {};

const csvFile =
    process.argv[2] ||
    path.join(__dirname, "../data/PlayerStatistics.csv");

fs.createReadStream(csvFile)

.pipe(csv())

.on("data", (row) => {

    const fullName =
        `${row.firstName} ${row.lastName}`.toLowerCase();

    if (!players[fullName]) {

        players[fullName] = {

            // ===========================
            // Basic Information
            // ===========================

            basic:{

                player:`${row.firstName} ${row.lastName}`,

                team:`${row.playerteamCity} ${row.playerteamName}`,

                position: getPosition(row.startingPosition),

                games:0

            },

            // ===========================
            // Running Totals
            // ===========================

            totals:{

                points:0,

                assists:0,

                rebounds:0,

                fg:0,

                three:0,

                ft:0,

                minutes:0

            },

            // ===========================
            // Records
            // ===========================

            records:{

                highestPoints:0,

                highestAssists:0,

                highestRebounds:0,

                mostMinutes:0

            },

            // ===========================
            // Season
            // ===========================

            season:{

                wins:0,

                losses:0

            },

            // ===========================
            // Home / Away Splits
            // ===========================

            home:{

                games:0,

                points:0

            },

            away:{

                games:0,

                points:0

            },

            // ===========================
            // Playoff / Regular Season
            // ===========================

            playoffs:{

                games:0,

                points:0

            },

            regular:{

                games:0,

                points:0

            },

            // ===========================
            // Achievements
            // ===========================

            achievements:{

                doubleDoubles:0,

                tripleDoubles:0

            },

            // ===========================
            // Games
            // ===========================

            latestGame:null,

            lastFiveGames:[]

        };

    }

    const p = players[fullName];

    // ===========================
    // Game Count
    // ===========================

    p.basic.games++;

    // ===========================
    // Numbers
    // ===========================

    const pts = Number(row.points)||0;

    const ast = Number(row.assists)||0;

    const reb = Number(row.reboundsTotal)||0;

    const fg = Number(row.fieldGoalsPercentage)||0;

    const three = Number(row.threePointersPercentage)||0;

    const ft = Number(row.freeThrowsPercentage)||0;

    const mins = Number(row.numMinutes)||0;

        // ===========================
    // Running Totals
    // ===========================

    p.totals.points += pts;
    p.totals.assists += ast;
    p.totals.rebounds += reb;
    p.totals.fg += fg;
    p.totals.three += three;
    p.totals.ft += ft;
    p.totals.minutes += mins;

    // ===========================
    // Highest Records
    // ===========================

    if (pts > p.records.highestPoints)
        p.records.highestPoints = pts;

    if (ast > p.records.highestAssists)
        p.records.highestAssists = ast;

    if (reb > p.records.highestRebounds)
        p.records.highestRebounds = reb;

    if (mins > p.records.mostMinutes)
        p.records.mostMinutes = mins;

    // ===========================
    // Wins & Losses
    // ===========================

    if (String(row.win) === "1") {

        p.season.wins++;

    } else {

        p.season.losses++;

    }

    // ===========================
    // Home / Away
    // ===========================

    if (String(row.home) === "1") {

        p.home.games++;
        p.home.points += pts;

    } else {

        p.away.games++;
        p.away.points += pts;

    }

    // ===========================
    // Playoff / Regular Season
    // ===========================

    if (

        row.gameType &&
        row.gameType.toLowerCase().includes("play")

    ) {

        p.playoffs.games++;
        p.playoffs.points += pts;

    } else {

        p.regular.games++;
        p.regular.points += pts;

    }

    // ===========================
    // Double Double
    // ===========================

    let categories = 0;

    if (pts >= 10) categories++;
    if (ast >= 10) categories++;
    if (reb >= 10) categories++;

    if (categories >= 2)
        p.achievements.doubleDoubles++;

    if (categories >= 3)
        p.achievements.tripleDoubles++;

    // ===========================
    // Latest Game
    // ===========================

    const currentGame = {

        date: row.gameDate,

        opponent:
            `${row.opponentteamCity} ${row.opponentteamName}`,

        result:
            String(row.win) === "1" ? "Win" : "Loss",

        points: pts,

        assists: ast,

        rebounds: reb,

        steals: Number(row.steals) || 0,

        blocks: Number(row.blocks) || 0,

        turnovers: Number(row.turnovers) || 0,

        fg: +(fg * 100).toFixed(1),

        three: +(three * 100).toFixed(1),

        ft: +(ft * 100).toFixed(1),

        minutes: mins

    };

    if (

        !p.latestGame ||

        new Date(currentGame.date) >

        new Date(p.latestGame.date)

    ) {

        p.latestGame = currentGame;

    }

    // ===========================
    // Last Five Games
    // ===========================

    p.lastFiveGames.push(currentGame);

    p.lastFiveGames.sort(

        (a, b) =>

            new Date(b.date) - new Date(a.date)

    );

    if (p.lastFiveGames.length > 5) {

        p.lastFiveGames.pop();

    }

})
.on("end", () => {

    for (const player in players) {

        const p = players[player];

        // ===========================
        // Career Averages
        // ===========================

        p.averages = {

            ppg: +(p.totals.points / p.basic.games).toFixed(1),

            apg: +(p.totals.assists / p.basic.games).toFixed(1),

            rpg: +(p.totals.rebounds / p.basic.games).toFixed(1),

            fg: +((p.totals.fg / p.basic.games) * 100).toFixed(1),

            three: +((p.totals.three / p.basic.games) * 100).toFixed(1),

            ft: +((p.totals.ft / p.basic.games) * 100).toFixed(1)

        };

        // ===========================
        // Season Summary
        // ===========================

        const totalGames =
            p.season.wins + p.season.losses;

        p.season.winPercentage =
            totalGames === 0
                ? 0
                : +((p.season.wins / totalGames) * 100).toFixed(1);

        // ===========================
        // Splits
        // ===========================

        p.splits = {

            homePPG:
                p.home.games === 0
                    ? 0
                    : +(p.home.points / p.home.games).toFixed(1),

            awayPPG:
                p.away.games === 0
                    ? 0
                    : +(p.away.points / p.away.games).toFixed(1),

            playoffPPG:
                p.playoffs.games === 0
                    ? 0
                    : +(p.playoffs.points / p.playoffs.games).toFixed(1),

            regularPPG:
                p.regular.games === 0
                    ? 0
                    : +(p.regular.points / p.regular.games).toFixed(1)

        };

        // ===========================
        // Remove Temporary Data
        // ===========================

        delete p.totals;

        delete p.home;

        delete p.away;

        delete p.playoffs;

        delete p.regular;

    }

    fs.writeFileSync(

        path.join(__dirname, "../data/playerSummary.json"),

        JSON.stringify(players, null, 2)

    );

    console.log("");

    console.log("======================================");

    console.log("✅ Orion Summary Builder Completed");

    console.log(`👥 Players Processed : ${Object.keys(players).length}`);

    console.log("📄 Output : data/playerSummary.json");

    console.log("======================================");

});