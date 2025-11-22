import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-header">
          <h1>MyGoLogin</h1>
          <p>Gestión centralizada de perfiles de navegador</p>
        </div>
        <Outlet />
      </div>
    </div>
  );
}

