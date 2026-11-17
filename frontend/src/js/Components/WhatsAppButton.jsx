export default function WhatsAppButton({ number }) {
    if (!number) {
        return null;
    }

    return (
        <a
            className="whatsappFab"
            href={`https://wa.me/${number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                'Bonjour Joseph, je visite votre portfolio et je souhaite discuter d’un projet.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discuter sur WhatsApp"
            title="Discuter sur WhatsApp"
        >
            <i className="ti ti-brand-whatsapp" aria-hidden="true" />
        </a>
    );
}
