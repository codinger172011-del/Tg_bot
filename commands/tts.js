const fs = require("fs");
const path = require("path");
const gTTS = require("gtts");

module.exports = (bot) => {

    bot.on("message", async (msg) => {

        const chatId = msg.chat.id;
        const text = msg.text || "";

        // COMMAND
        if (text.startsWith(".tts ")) {

            try {

                // SPLIT
                const args = text.split(" ");

                // BAHASA
                const lang = args[1]?.toLowerCase();

                // TEXT
                const say = args.slice(2).join(" ");

                // VALIDASI
                if (!lang || !say) {

                    return bot.sendMessage(
                        chatId,
`❌ Format salah

Contoh:
.tts id halo semua
.tts en hello`
                    );
                }

                // FILE
                const output =
                    path.join(__dirname, "tts.mp3");

                // HAPUS FILE LAMA
                if (fs.existsSync(output)) {

                    fs.unlinkSync(output);
                }

                // TTS
                const tts = new gTTS(say, lang);

                // SAVE
                tts.save(output, async (err) => {

                    if (err) {

                        console.log(err);

                        return bot.sendMessage(
                            chatId,
                            "❌ Gagal membuat suara."
                        );
                    }

                    // KIRIM AUDIO
                    await bot.sendVoice(
                        chatId,
                        output
                    );

                    // HAPUS FILE
                    fs.unlinkSync(output);

                });

            } catch (err) {

                console.log(err);

                bot.sendMessage(
                    chatId,
                    "❌ Terjadi error."
                );
            }
        }

    });

};
