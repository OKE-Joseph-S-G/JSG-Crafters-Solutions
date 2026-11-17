import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function FlashMessages() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState(false);

    const message = flash?.success || flash?.error;
    const type = flash?.success ? 'success' : 'error';

    useEffect(() => {
        if (!message) {
            return;
        }

        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 7000);

        return () => clearTimeout(timer);
    }, [message]);

    if (!message || !visible) {
        return null;
    }

    return (
        <div className={`flash flash--${type}`} role="status" aria-live="polite">
            <i className={`ti ${type === 'success' ? 'ti-circle-check' : 'ti-alert-triangle'}`} aria-hidden="true" />
            <span>{message}</span>
            <button type="button" onClick={() => setVisible(false)} aria-label="Fermer le message">
                <i className="ti ti-x" aria-hidden="true" />
            </button>
        </div>
    );
}
