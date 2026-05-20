const BOT_TOKEN = "8651478230:AAEaAykHJtqDEmJ5hTNkefehGJR2CmeGYfc";
const ADMIN_ID = 8746343204;

exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 200, body: 'OK' };
    }
    
    const update = JSON.parse(event.body);
    
    // Callback query (inline tugma bosilganda)
    if (update.callback_query) {
        const callback = update.callback_query;
        const data = callback.data;
        const messageId = callback.message.message_id;
        const chatId = callback.message.chat.id;
        
        console.log('Callback received:', { data, messageId, chatId });
        
        if (data.startsWith('approve_')) {
            const orderId = parseInt(data.split('_')[1]);
            
            // Webhook orqali tasdiqlash
            // Ma'lumotlarni saqlash uchun bizga global storage kerak
            // Buning uchun Netlify KV yoki tashqi DB ishlatish kerak
            
            // Hozircha console.log qilamiz
            console.log(`Order ${orderId} approved from inline button!`);
            
            // Foydalanuvchiga xabar yuborish
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: callback.from.id,
                    text: `✅ Buyurtmangiz tasdiqlandi!`,
                    parse_mode: 'HTML'
                })
            });
            
            // Xabarni tahrirlash
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    message_id: messageId,
                    text: `✅ Buyurtma TASDIQLANDI!`,
                    parse_mode: 'HTML'
                })
            });
            
            // Callback answer
            await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    callback_query_id: callback.id,
                    text: "✅ Buyurtma tasdiqlandi!",
                    show_alert: false
                })
            });
        }
    }
    
    return {
        statusCode: 200,
        body: JSON.stringify({ status: 'ok' })
    };
};