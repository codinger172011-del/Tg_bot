const fs = require("fs");
const path = require("path");
const axios = require("axios");
const { exec } = require("child_process");

module.exports = (bot) => {

    bot.on("message", async (msg) => {

        const chatId = msg.chat.id;
        const text = msg.text || "";

        // COMMAND
        if (text === ".sticker") {

            // HARUS REPLY FOTO
            if (
                !msg.reply_to_message ||
                !msg.reply_to_message.photo
            ) {

                return bot.sendMessage(
                    chatId,
                    "❌ Reply foto dengan command .sticker"
                );
            }

            try {

                // FOTO TERBESAR
                const photo =
                    msg.reply_to_message.photo[
                        msg.reply_to_message.photo.length - 1
                    ];

                // GET FILE
                const file = await bot.getFile(photo.file_id);

                const fileUrl =
`https://api.telegram.org/file/bot${process.env.BOT_TOKEN}/${file.file_path}`;

                // PATH
                const inputPath = path.join(__dirname, "input.jpg");
                const outputPath = path.join(__dirname, "output.webp");

                // DOWNLOAD FOTO
                const response = await axios({
                    url: fileUrl,
                    responseType: "arraybuffer"
                });

                fs.writeFileSync(inputPath, response.data);

                // CONVERT KE WEBP
                exec(
`ffmpeg -i ${inputPath} -vf "scale=512:512:force_original_aspect_ratio=decrease" ${outputPath} -y`,
                    async (err) => {

                        if (err) {

                            console.log(err);

                            return bot.sendMessage(
                                chatId,
                                "❌ Gagal convert sticker."
                            );
                        }

                        // KIRIM STICKER
                        await bot.sendSticker(
                            chatId,
                            outputPath
                        );

                        // HAPUS FILE
                        fs.unlinkSync(inputPath);
                        fs.unlinkSync(outputPath);

                    }
                );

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
