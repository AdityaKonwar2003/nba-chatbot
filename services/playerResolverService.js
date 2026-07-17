const { getAllPlayers } = require("../utils/playerSummary");

const nicknameMap = {

    "steph": "Stephen Curry",
    "curry": "Stephen Curry",

    "bron": "LeBron James",
    "lebron": "LeBron James",

    "kd": "Kevin Durant",
    "durant": "Kevin Durant",

    "jokic": "Nikola Jokic",

    "giannis": "Giannis Antetokounmpo",

    "luka": "Luka Doncic",

    "booker": "Devin Booker",

    "book": "Devin Booker",

    "tatum": "Jayson Tatum",

    "brown": "Jaylen Brown",

    "wemby": "Victor Wembanyama",
    "wembanyama": "Victor Wembanyama",

    "sga": "Shai Gilgeous-Alexander",

    "ad": "Anthony Davis",

    "brunson": "Jalen Brunson",

    "harden": "James Harden",

    "kyrie": "Kyrie Irving",

    "embiid": "Joel Embiid",

    "morant": "Ja Morant",

    "trae": "Trae Young",

    "fox": "De'Aaron Fox"

};

function resolvePlayer(input) {

    const text = input.toLowerCase();

    // 1. Nickname Map
    for (const key in nicknameMap) {

        if (text.includes(key)) {

            return nicknameMap[key];

        }

    }

    // 2. Exact Full Name
    const players = getAllPlayers();

    for (const player of players) {

        const fullName = player.basic.player.toLowerCase();

        if (text.includes(fullName)) {

            return player.basic.player;

        }

    }

    // 3. Last Name
    for (const player of players) {

        const fullName = player.basic.player;

        const lastName =
            fullName.split(" ").pop().toLowerCase();

        if (text.includes(lastName)) {

            return fullName;

        }

    }

    return null;

}

module.exports = {

    resolvePlayer

};