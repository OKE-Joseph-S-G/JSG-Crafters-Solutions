export default function Field({ label, error, hint, children, full = false }) {
    return (
        <label className={`field ${full ? 'field--full' : ''}`}>
            <span className="field__label">{label}</span>
            {children}
            {hint ? <span className="field__hint">{hint}</span> : null}
            {error ? <span className="fieldError">{error}</span> : null}
        </label>
    );
}

export function TextInput({ value, onChange, ...props }) {
    return <input value={value ?? ''} onChange={(event) => onChange(event.target.value)} {...props} />;
}

export function TextArea({ value, onChange, ...props }) {
    return <textarea value={value ?? ''} onChange={(event) => onChange(event.target.value)} {...props} />;
}
