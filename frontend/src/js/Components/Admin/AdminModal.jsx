import { useEffect } from 'react';

export default function AdminModal({ open, title, description, onClose, children, wide = false }) {
    useEffect(() => {
        if (!open) {
            return;
        }

        const onKey = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.body.classList.add('modal-open');
        window.addEventListener('keydown', onKey);

        return () => {
            document.body.classList.remove('modal-open');
            window.removeEventListener('keydown', onKey);
        };
    }, [open, onClose]);

    if (!open) {
        return null;
    }

    return (
        <div className={`adminModal ${wide ? 'adminModal--wide' : ''}`} role="dialog" aria-modal="true">
            <button type="button" className="adminModal__backdrop" aria-label="Fermer" onClick={onClose} />
            <div className="adminModal__panel">
                <header className="adminModal__header">
                    <div>
                        <h2>{title}</h2>
                        {description ? <p>{description}</p> : null}
                    </div>
                    <button type="button" className="iconBtn" onClick={onClose} aria-label="Fermer">
                        <i className="ti ti-x" aria-hidden="true" />
                    </button>
                </header>
                <div className="adminModal__body">{children}</div>
            </div>
        </div>
    );
}
