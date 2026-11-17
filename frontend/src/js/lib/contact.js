export const DEFAULT_WHATSAPP_MESSAGE =
    'Bonjour Joseph, je vous contacte depuis votre site. J’aimerais parler d’un projet.';

/**
 * Construit un lien WhatsApp avec un message prérempli.
 */
export function whatsappLink(number, message = DEFAULT_WHATSAPP_MESSAGE) {
    if (!number) {
        return '';
    }

    const digits = String(number).replace(/\D/g, '');

    return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : '';
}
