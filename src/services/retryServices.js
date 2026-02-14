async function sendWithRetry(bot, chatId, message, retries = 2) {
    for (let i = 0; i <= retries; i++ ) {
        try {
            await bot.sendMessage(chatId, message);
            return;

        } catch (error) {
            console.log(`Tentativa ${i + 1} falhou`)
                
        if (i === retries) {
            console.error("Erro definido", error);

        }
        await new Promise (resolve => setTimeout(resolve, 2000));
         
    }
    }  
}

module.exports = sendWithRetry