import { useTheme } from '../context/ThemeContext';
import './Settings.css';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="settings">
      <h1>Configuración</h1>
      
      <div className="settings-section">
        <h2>Apariencia</h2>
        <div className="setting-item">
          <label>Tema</label>
          <button onClick={toggleTheme} className="theme-toggle">
            Cambiar a {theme === 'light' ? 'oscuro' : 'claro'}
          </button>
        </div>
      </div>
    </div>
  );
}

