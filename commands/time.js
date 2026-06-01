module.exports = (bot) => {

    bot.on("message", (msg) => {

        const chatId = msg.chat.id;
        const text = msg.text;

        // JAM
        if (text === ".jam") {

            const now = new Date();

            const jam = now.toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });

            bot.sendMessage(chatId, `⏰ Jam sekarang: ${jam}`);
        }

        // DAY
        else if (text === ".day") {

            const now = new Date();

            const hari = now.toLocaleDateString("id-ID", {
                weekday: "long"
            });

            bot.sendMessage(chatId, `📅 Hari ini: ${hari}`);
        }

    });

};
