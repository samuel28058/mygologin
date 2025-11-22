import './Loader.css';

export default function Loader({ size = 'medium' }) {
  return (
    <div className={`loader loader-${size}`}>
      <div className="loader-spinner"></div>
    </div>
  );
}

