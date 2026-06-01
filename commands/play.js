const fs = require("fs");
const path = require("path");
const yts = require("yt-search");
const { exec } = require("child_process");

module.exports = (bot) => {

    bot.on("message", async (msg) => {

        const chatId = msg.chat.id;
        const text = msg.text || "";

        if (text.startsWith(".play ")) {

            const query = text.slice(6);

            if (!query) {

                return bot.sendMessage(
                    chatId,
                    "❌ Masukkan nama lagu."
                );
            }

            try {

                // SEARCH
                const search = await yts(query);

                const video = search.videos[0];

                if (!video) {

                    return bot.sendMessage(
                        chatId,
                        "❌ Lagu tidak ditemukan."
                    );
                }

                bot.sendMessage(
                    chatId,
`🎵 Sedang mendownload...

📌 ${video.title}`
                );

                // HAPUS FILE LAMA
                const oldFiles =
                    fs.readdirSync(__dirname);

                oldFiles.forEach(file => {

                    if (file.startsWith("audio.")) {

                        fs.unlinkSync(
                            path.join(__dirname, file)
                        );
                    }
                });

                // OUTPUT
                const outputPath =
                    path.join(__dirname, "audio.%(ext)s");

                // COMMAND
                const command =
`yt-dlp \
-f bestaudio[ext=m4a]/bestaudio \
-o "${outputPath}" \
"${video.url}"`;

                exec(command, async (err) => {

                    if (err) {

                        console.log(err);

                        return bot.sendMessage(
                            chatId,
                            "❌ Gagal download audio."
                        );
                    }

                    try {

                        // CARI FILE
                        const files =
                            fs.readdirSync(__dirname);

                        const audioFile =
                            files.find(file =>
                                file.startsWith("audio.")
                            );

                        if (!audioFile) {

                            return bot.sendMessage(
                                chatId,
                                "❌ Audio tidak ditemukan."
                            );
                        }

                        const finalAudio =
                            path.join(__dirname, audioFile);

                        // CEK SIZE
                        const stats =
                            fs.statSync(finalAudio);

                        if (stats.size <= 0) {

                            fs.unlinkSync(finalAudio);

                            return bot.sendMessage(
                                chatId,
                                "❌ File audio kosong."
                            );
                        }

                        // KIRIM AUDIO
                        await bot.sendAudio(
                            chatId,
                            finalAudio,
                            {
                                title: video.title,
                                performer: video.author.name
                            }
                        );

                        // HAPUS FILE
                        fs.unlinkSync(finalAudio);

                    } catch (err) {

                        console.log(err);

                        bot.sendMessage(
                            chatId,
                            "❌ Gagal mengirim audio."
                        );
                    }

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
