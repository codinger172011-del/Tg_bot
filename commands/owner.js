module.exports = (bot) => {

    bot.on("message", (msg) => {

        const chatId = msg.chat.id;
        const text = msg.text;

        // OWNER
        if (text === ".owner") {

            bot.sendMessage(chatId,
`👑 OWNER BOT

Nama: Tama
Telegram: @username`
            );
        }

    });

};
