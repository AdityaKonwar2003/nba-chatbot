function detectIntent(message) {

    const text = message.toLowerCase();

    // ===========================
    // Comparison
    // ===========================

    if (

    text.includes("compare") ||

    text.includes(" vs ") ||

    text.includes(" versus ") ||

    text.includes(" and ") ||

    text.includes(" against ") ||

    text.includes(" with ") ||

    text.includes("who is better")

) {

    return {

        intent: "COMPARE"

    };

}

    // ===========================
    // Top Scorers
    // ===========================

    if (
        text.includes("top scorer") ||
        text.includes("top scorers") ||
        text.includes("leading scorer") ||
        text.includes("highest scorer")
    ) {

        return {
            intent: "TOP_SCORERS"
        };

    }

    // ===========================
    // Top Rebounders
    // ===========================

    if (
        text.includes("top rebound") ||
        text.includes("best rebound") ||
        text.includes("rebound leader")
    ) {

        return {
            intent: "TOP_REBOUNDERS"
        };

    }

    // ===========================
    // Top Assists
    // ===========================

    if (
        text.includes("top assist") ||
        text.includes("assist leader")
    ) {

        return {
            intent: "TOP_ASSISTS"
        };

    }

    // ===========================
    // Latest Game
    // ===========================

    if (
        text.includes("latest game") ||
        text.includes("last game") ||
        text.includes("recent game")
    ) {

        return {
            intent: "LATEST_GAME"
        };

    }

    // ===========================
    // Prediction
    // ===========================

    if (
        text.includes("predict") ||
        text.includes("prediction") ||
        text.includes("next game")
    ) {

        return {
            intent: "PREDICTION"
        };

    }

    // ===========================
    // Default
    // ===========================

    return {

        intent: "PLAYER_INFO"

    };

}

module.exports = {

    detectIntent

};