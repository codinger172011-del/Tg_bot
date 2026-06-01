require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN, {
    polling: true
});

console.log("Bot berjalan...");

// IMPORT COMMAND
const mainCommand = require("./commands/menu");
const timeCommand = require("./commands/time");
const toolsCommand = require("./commands/tools");
const ownerCommand = require("./commands/owner");
const stickerCommand = require("./commands/sticker");
const playCommand = require("./commands/play");
const ttsCommand = require("./commands/tts");




// JALANKAN SEMUA COMMAND
mainCommand(bot);
timeCommand(bot);
toolsCommand(bot);
ownerCommand(bot);
stickerCommand(bot);
playCommand(bot);
ttsCommand(bot);
