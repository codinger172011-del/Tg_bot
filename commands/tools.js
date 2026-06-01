const QRCode = require("qrcode");

module.exports = (bot) => {

    bot.on("message", async (msg) => {

        const chatId = msg.chat.id;

        // AMANKAN TEXT
        const text = msg.text || "";

        // QR
        if (text.startsWith(".qr ")) {

            const qrText = text.slice(4);

            if (!qrText) {

                return bot.sendMessage(
                    chatId,
                    "❌ Masukkan text atau link."
                );
            }

            try {

                const qrImage = await QRCode.toBuffer(qrText);

                bot.sendPhoto(chatId, qrImage, {
                    caption: "✅ QR berhasil dibuat"
                });

            } catch {

                bot.sendMessage(
                    chatId,
                    "❌ Gagal membuat QR."
                );
            }
        }

    });

};
