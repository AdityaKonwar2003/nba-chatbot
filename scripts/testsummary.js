const { getPlayerSummary } = require("../utils/playerSummary");

console.time("search");

const player = getPlayerSummary("Stephen Curry");

console.timeEnd("search");

console.log(player);
