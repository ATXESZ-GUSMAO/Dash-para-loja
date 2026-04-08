/**
 * Gera um link de WhatsApp para um produto específico.
 * 
 * @param {string} phone - Número do WhatsApp com DDD (apenas números). Ex: '5511999999999'
 * @param {string} productName - Nome do produto selecionado.
 * @returns {string} - URL formatada para o WhatsApp.
 */
export function generateWhatsAppLink(phone, productName) {
    const message = `Olá, tenho interesse no produto *${productName}* que vi no catálogo.`;
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phone}?text=${encodedMessage}`;
}
