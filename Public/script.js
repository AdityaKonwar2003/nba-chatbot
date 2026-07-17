const chat = document.getElementById("chat");

// ========================================
// Welcome Message
// ========================================

const welcomeDiv = document.createElement("div");

welcomeDiv.className = "bot";

welcomeDiv.innerHTML = `
<strong>Orion:</strong><br><br>

👋 Hello! I am <b>Orion</b>, your NBA AI Assistant.<br><br>

I can help you with:

<ul>
    <li>🏀 NBA Players</li>
    <li>👥 NBA Teams</li>
    <li>📊 Player Statistics</li>
    <li>🏆 Awards & Achievements</li>
    <li>⚔️ Player Comparisons</li>
    <li>📅 NBA Seasons & Records</li>
</ul>

<b>Which NBA player or team would you like to know about today?</b>
`;

chat.appendChild(welcomeDiv);

chat.scrollTop = chat.scrollHeight;


// ========================================
// Send Message
// ========================================

async function sendMessage() {

    const input = document.getElementById("message");
    const message = input.value.trim();

    if (!message) return;

    // Disable input while waiting
    input.disabled = true;

    // -----------------------------
    // User Message
    // -----------------------------

    const userDiv = document.createElement("div");

    userDiv.className = "user";

    userDiv.innerHTML = `
        <strong>You:</strong> ${message}
    `;

    chat.appendChild(userDiv);

    chat.scrollTop = chat.scrollHeight;

    input.value = "";

    // -----------------------------
    // Typing Indicator
    // -----------------------------

    const typingDiv = document.createElement("div");

    typingDiv.className = "bot";

    typingDiv.id = "typing";

    typingDiv.innerHTML = `
        <strong>Orion:</strong><br><br>
        🏀 Orion is thinking...
    `;

    chat.appendChild(typingDiv);

    chat.scrollTop = chat.scrollHeight;

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message
            })

        });

        const data = await response.json();

        // Remove typing message
        typingDiv.remove();

        // -----------------------------
        // Orion Reply
        // -----------------------------

        const botDiv = document.createElement("div");

        botDiv.className = "bot";

        botDiv.innerHTML = `
            <strong>Orion:</strong><br><br>
            ${marked.parse(data.reply)}
        `;

        chat.appendChild(botDiv);

        chat.scrollTop = chat.scrollHeight;

    }

    catch (error) {

        if (typingDiv)
            typingDiv.remove();

        const errorDiv = document.createElement("div");

        errorDiv.className = "bot";

        errorDiv.innerHTML = `
            <strong>Orion:</strong><br><br>

            ❌ Unable to connect to the server.

            <br><br>

            Please make sure the backend server is running.
        `;

        chat.appendChild(errorDiv);

        chat.scrollTop = chat.scrollHeight;

        console.error(error);

    }

    finally {

        input.disabled = false;

        input.focus();

    }

}


// ========================================
// Press Enter
// ========================================

document.getElementById("message").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        sendMessage();

    }

});