const sendWithRetry = require('../services/retryServices');

module.exports = (bot) => {
    bot.onText(/\/start/, async (msg) => {
        const chatId = msg.chat.id;
        bot.sendMessage(chatId, "Funcionou!!")

        const link = "https://seulink.com";

        await sendWithRetry(bot, chatId, link);

    });
};