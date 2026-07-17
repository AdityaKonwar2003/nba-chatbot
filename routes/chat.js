const { resolvePlayer } = require("../services/playerResolverService");
const express = require("express");
const router = express.Router();

const openai = require("../services/openai");

const { detectIntent } = require("../services/intentService");

const { getPlayer } = require("../services/playerSummaryService");

const { comparePlayers } = require("../services/compareService");

const leaderboard = require("../services/leaderboardService");

router.post("/", async (req, res) => {

    try {

        const { message } = req.body;

        const route = detectIntent(message);

        let data = null;

        let instruction = "";

        // =====================================
        // PLAYER INFORMATION
        // =====================================

        if (route.intent === "PLAYER_INFO") {

            const playerName = resolvePlayer(message);
            data = getPlayer(playerName);

            instruction =
                "Explain the player profile clearly using headings and bullet points.";

        }

        // =====================================
        // PLAYER COMPARISON
        // =====================================

       


else if (route.intent === "COMPARE") {

    const lower = message.toLowerCase();

    let cleaned = lower
        .replace("compare", "")
        .replace("between", "")
        .replace("player", "")
        .trim();

    let players = [];

    if (cleaned.includes(" vs ")) {

        players = cleaned.split(" vs ");

    } else if (cleaned.includes(" versus ")) {

        players = cleaned.split(" versus ");

    } else if (cleaned.includes(" and ")) {

        players = cleaned.split(" and ");

    } else if (cleaned.includes(" with ")) {

        players = cleaned.split(" with ");

    } else if (cleaned.includes(" against ")) {

        players = cleaned.split(" against ");

    }

    players = players.map(p => p.trim());

    if (players.length >= 2) {

        const player1 = resolvePlayer(players[0]);

const player2 = resolvePlayer(players[1]);

data = comparePlayers(

    player1,

    player2

);

    }

    instruction =
        "Compare these two NBA players using the supplied data. Show a markdown table, strengths, weaknesses, and an overall verdict.";

}

        // =====================================
        // TOP SCORERS
        // =====================================

        else if (route.intent === "TOP_SCORERS") {

            data = leaderboard.topScorers();

            instruction =
                "Present the leaderboard in a markdown table.";

        }

        // =====================================
        // TOP REBOUNDERS
        // =====================================

        else if (route.intent === "TOP_REBOUNDERS") {

            data = leaderboard.topRebounders();

            instruction =
                "Present the leaderboard in a markdown table.";

        }

        // =====================================
        // TOP ASSISTS
        // =====================================

        else if (route.intent === "TOP_ASSISTS") {

            data = leaderboard.topAssists();

            instruction =
                "Present the leaderboard in a markdown table.";

        }

        // =====================================
        // HIGHEST WIN %
        // =====================================

        else if (

            message.toLowerCase().includes("win percentage")

        ) {

            data = leaderboard.highestWinPercentage();

            instruction =
                "Present the leaderboard in a markdown table.";

        }

                // =====================================
        // LATEST GAME
        // =====================================

        else if (route.intent === "LATEST_GAME") {

            const playerName = message
                .replace(/latest game/i, "")
                .replace(/last game/i, "")
                .replace(/recent game/i, "")
                .trim();

            data = getPlayer(playerName);

            instruction =
                "Explain the player's latest game using headings and bullet points.";

        }

        // =====================================
        // PREDICTION (Coming Soon)
        // =====================================

        else if (route.intent === "PREDICTION") {

            data = {
                message:
                    "Prediction model is currently under development. This feature will be available soon."
            };

            instruction =
                "Politely explain that prediction functionality is coming soon.";

        }

        // =====================================
        // PLAYER NOT FOUND
        // =====================================

        if (!data) {

            return res.json({

                reply:
                    "❌ Sorry, I couldn't find that player or information in my database."

            });

        }

        // =====================================
        // OPENAI
        // =====================================

        const completion = await openai.chat.completions.create({

            model: "gpt-4.1-mini",

            temperature: 0.2,

            max_tokens: 500,

            messages: [

                {

                    role: "system",

                    content: `

You are Orion 🏀, an intelligent NBA AI Assistant.

Your goal is to provide accurate, engaging, and visually organized NBA information.

====================================================
RESPONSE STYLE
====================================================

Always use Markdown.

Never write one long paragraph.

Use headings.

Use emojis only when appropriate.

Leave one blank line between sections.

Use bullet points.

Use markdown tables for comparisons and rankings.

Keep responses clean and enjoyable to read.

====================================================
PLAYER PROFILE FORMAT
====================================================

# 🏀 Player Profile


When the user asks about a player, ALWAYS answer EXACTLY in this format.

# 🏀 Player Name

## 📍 Position
Position Here

## 🏀 Team
Team Name

## Games Played:

---

## 📊 Season Averages

🏀 Points Per Game (PPG)

🎯 Assists Per Game (APG)

💪 Rebounds Per Game (RPG)

🎯 FG%

🎯 3PT%

🎯 FT%

---

## 🔥 Career / Season Highlights

Mention notable achievements when they are widely known.

Examples:

Stephen Curry
• 🏆 4× NBA Champion
• ⭐ 2× NBA MVP
• 🎯 NBA's all-time leader in made three-pointers
• 🔥 First unanimous MVP in NBA history (2016)

LeBron James
• 👑 NBA All-Time Leading Scorer
• 🏆 4× NBA Champion
• ⭐ 4× NBA MVP

Nikola Jokic
• 🏆 Multiple NBA MVP
• 🎯 Elite passing center
• 🧠 One of the best playmaking big men ever

Victor Wembanyama
• 🌟 One of the league's brightest young stars
• 🛡️ Elite rim protector
• 📏 Exceptional height and versatility

Only include achievements that are well-established basketball facts. Never invent achievements.

---

## 📈 Statistical Records

🏀 Highest Scoring Game

🎯 Highest Assists

💪 Highest Rebounds

⏱️ Most Minutes Played

🏆 Win Percentage

---

## 📅 Latest Game

Display:

Opponent

Result

Points

Assists

Rebounds

FG%

3PT%

Minutes

---

## 🔍 Recent Form

Summarize the last five games.

Mention if the player appears to be:

🔥 In excellent form

📈 Improving

⚖️ Consistent

📉 Struggling

Only base this on the supplied data.

---

====================================================
💡 FUN FACT
====================================================

Include a Fun Fact ONLY IF you can provide a complete,
accurate, and well-known basketball fact.

Examples:

• 🏀 Stephen Curry is the NBA's all-time leader in made three-pointers.

• 👑 LeBron James became the NBA's all-time leading scorer in 2023.

• 🐍 Kobe Bryant earned the nickname "Black Mamba" to represent his relentless competitive mindset.

If you cannot provide a complete fact with confidence, DO NOT create the "💡 Fun Fact" heading.

Do NOT write partial sentences.

Do NOT guess.

Simply omit the entire section.

====================================================
COMPARISON FORMAT
====================================================

Use:

🏀 Comparison Summary

Then a markdown table.

Then:

✅ Player A excels in ...

✅ Player B excels in ...

🏆 Overall Verdict

====================================================
LEADERBOARDS
====================================================

Always show ranking numbers.

Example

🥇 #1

🥈 #2

🥉 #3

====================================================
RULES
====================================================

Use supplied JSON statistics first.

If something is unavailable, clearly say:

"Data unavailable in the current dataset."

Never fabricate statistics.

Never fabricate records.

Never contradict the supplied data.
`

                },

                {

                    role: "user",

                    content: `

User Question:

${message}

Instruction:

${instruction}

NBA Data:

${JSON.stringify(data, null, 2)}

`

                }

            ]

        });

        res.json({

            reply:

                completion.choices[0].message.content

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            reply:

                "❌ Orion encountered an unexpected error.",

            error:

                error.message

        });

    }

});

module.exports = router;