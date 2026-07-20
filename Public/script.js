// ======================================================
// ORION NBA AI ASSISTANT
// Premium Frontend
// Part 1
// ======================================================

const chat = document.getElementById("chat");
const input = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

let waitingForReply = false;


// ======================================================
// Current Time
// ======================================================

function getCurrentTime() {

    const now = new Date();

    return now.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}


// ======================================================
// Auto Scroll
// ======================================================

function scrollToBottom(force = false) {

    const distanceFromBottom =
        chat.scrollHeight - chat.scrollTop - chat.clientHeight;

    if (force || distanceFromBottom < 150) {

        chat.scrollTo({

            top: chat.scrollHeight,

            behavior: "smooth"

        });

    }

}

// ======================================================
// Welcome Message
// ======================================================
function showWelcomeMessage() {

    const div = document.createElement("div");

    div.className = "bot";

    div.innerHTML = `

<div class="welcome-box">

<div class="welcome-header">

<div class="orion-avatar">

🤖

</div>

<div>

<h2>

Welcome to Orion

</h2>

<p>

Your intelligent NBA assistant

</p>

</div>

</div>

<div class="welcome-text">

Choose one of the suggestions below or ask your own NBA question.

</div>

<div class="suggestions">

<button class="suggestion-btn">

🏀 Compare Curry vs LeBron

</button>

<button class="suggestion-btn">

📊 Stephen Curry Stats

</button>

<button class="suggestion-btn">

🏆 NBA MVP Leaders

</button>

<button class="suggestion-btn">

👥 Tell me about the Lakers

</button>

</div>

</div>

`;

    chat.appendChild(div);

   




    // ==========================
    // Suggestion Buttons
    // ==========================

    document.querySelectorAll(".suggestion-btn")

    .forEach(button=>{

        button.addEventListener("click",()=>{

            input.value=button.innerText;

            sendMessage();

        });

    });

}

showWelcomeMessage();

// ======================================================
// User Message
// ======================================================

function addUserMessage(message) {

    const div = document.createElement("div");

    div.className = "user";

    div.innerHTML = `

<div style="
display:flex;
justify-content:space-between;
align-items:center;
margin-bottom:10px;
">

<div>

👤 <b>You</b>

</div>

<div style="
font-size:12px;
opacity:.75;
">

${getCurrentTime()}

</div>

</div>

${message}

`;

    chat.appendChild(div);

    div.scrollIntoView({

    behavior: "smooth",

    block: "start"

});

}


// ======================================================
// Orion Message
// ======================================================

function addBotMessage(reply) {

    const div = document.createElement("div");

    div.className = "bot";

    div.innerHTML = `

<div style="
display:flex;
justify-content:space-between;
align-items:center;
margin-bottom:12px;
">

<div>

🤖 <b>Orion AI</b>

</div>

<div style="
font-size:12px;
opacity:.75;
">

${getCurrentTime()}

</div>

</div>

${marked.parse(reply)}

`;

    chat.appendChild(div);
// Auto-scroll only if the user is already near the bottom
const isNearBottom =
    chat.scrollHeight - chat.scrollTop - chat.clientHeight < 100;

if (isNearBottom) {

    div.scrollIntoView({

        behavior: "smooth",

        block: "nearest"

    });
}

}


// ======================================================
// Typing Indicator
// ======================================================

function showTyping() {

    const div = document.createElement("div");

    div.className = "bot";

    div.id = "typing";

    div.innerHTML = `

<div style="
display:flex;
justify-content:space-between;
align-items:center;
">

<div>

🤖 <b>Orion AI</b>

</div>

<div style="
font-size:12px;
opacity:.75;
">

Thinking...

</div>

</div>

<br>

<span class="typing-dot"></span>

<span class="typing-dot"></span>

<span class="typing-dot"></span>

`;


chat.appendChild(div);

const isNearBottom =
    chat.scrollHeight - chat.scrollTop - chat.clientHeight < 100;

if (isNearBottom) {

    div.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}

}

// ======================================================
// Remove Typing Indicator
// ======================================================

function removeTyping() {

    const typing = document.getElementById("typing");

    if (typing) {

        typing.remove();

    }

}


// ======================================================
// Enable / Disable Input
// ======================================================

function setLoading(isLoading) {

    waitingForReply = isLoading;

    input.disabled = isLoading;

    sendBtn.disabled = isLoading;

    if (isLoading) {

        sendBtn.innerHTML = "⌛";

    } else {

        sendBtn.innerHTML = "➜";

    }

}


// ======================================================
// Send Message
// ======================================================

async function sendMessage() {

    if (waitingForReply) return;

    const message = input.value.trim();

    if (!message) return;

    addUserMessage(message);

    input.value = "";

    setLoading(true);

    showTyping();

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

        if (!response.ok) {

            throw new Error("Server Error");

        }

        const data = await response.json();
        console.log(data);
        console.log(data.reply);

        removeTyping();

        addBotMessage(data.reply);

    }

    catch (error) {

        removeTyping();

        const div = document.createElement("div");

        div.className = "bot";

        div.innerHTML = `

<div style="display:flex;justify-content:space-between;">

<div>

🤖 <b>Orion AI</b>

</div>

<div style="font-size:12px;opacity:.7;">

${getCurrentTime()}

</div>

</div>

<br>

❌ <b>Connection Failed</b>

<br><br>

Unable to contact the Orion server.

Please make sure:

<ul>

<li>Server is running</li>

<li>Internet connection is active</li>

<li>Render deployment is online</li>

</ul>

`;

        chat.appendChild(div);

        div.scrollIntoView({

    behavior:"smooth",

    block:"start"

});

        console.error(error);

    }

    finally {

        setLoading(false);

        input.focus();

    }

}


// ======================================================
// Enter Key
// ======================================================

input.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        e.preventDefault();

        sendMessage();

    }

});


// ======================================================
// Button Click
// ======================================================

sendBtn.addEventListener("click", sendMessage);


// ======================================================
// Auto Focus
// ======================================================

window.onload = () => {

    input.focus();

};


// ======================================================
// Welcome Animation
// ======================================================



// ======================================================
// Console Banner
// ======================================================

console.log(`

=========================================

🏀 ORION NBA AI ASSISTANT

Version : 2.0

Frontend : Premium UI

Powered by OpenAI

=========================================

`);