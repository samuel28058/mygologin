import { useState, useEffect } from 'react';
import './ProfileForm.css';

export default function ProfileForm({ profile, onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [browser, setBrowser] = useState('chrome');
  const [settings, setSettings] = useState({});

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setBrowser(profile.browser || 'chrome');
      setSettings(profile.settings || {});
    }
  }, [profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name,
      browser,
      settings
    });
  };

  return (
    <form onSubmit={handleSubmit} className="profile-form">
      <div className="form-group">
        <label htmlFor="name">Nombre del Perfil</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="browser">Navegador</label>
        <select
          id="browser"
          value={browser}
          onChange={(e) => setBrowser(e.target.value)}
        >
          <option value="chrome">Chrome</option>
          <option value="firefox">Firefox</option>
          <option value="edge">Edge</option>
        </select>
      </div>
      
      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {profile ? 'Actualizar' : 'Crear'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

