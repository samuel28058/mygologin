import './Input.css';

export default function Input({ label, error, ...props }) {
  return (
    <div className="input-group">
      {label && <label htmlFor={props.id}>{label}</label>}
      <input {...props} className={`input ${error ? 'input-error' : ''}`} />
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
}

