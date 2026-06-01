module.exports = (bot) => {

    bot.on("message", (msg) => {

        const chatId = msg.chat.id;
        const text = msg.text;

        // MENU
        if (text === ".menu") {

            bot.sendMessage(chatId,
`📋 MENU BOT

⚙️ Main
.menu
.ping
.info
.owner

🕒 Time
.jam
.day

🛠 Tools
.qr
.tts
.play
.sticker`
            );
        }

        // PING
        else if (text === ".ping") {

            bot.sendMessage(chatId, "🏓 Pong!");

        }

        // INFO
        else if (text === ".info") {

            const firstName = msg.from.first_name || "-";

            const username = msg.from.username
                ? "@" + msg.from.username
                : "Tidak ada";

            const userId = msg.from.id;

            bot.sendMessage(chatId,
`👤 INFO USER

🪪 Nama: ${firstName}
📛 Username: ${username}
🆔 ID: ${userId}`
            );
        }

    });

};
