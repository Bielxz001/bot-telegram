require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const botController = require('./controllers/botController');

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling:true});

botController(bot);

console.log("Bot rodando...")