import { useProfiles } from '../hooks/useProfile';
import './Dashboard.css';

export default function Dashboard() {
  const { profiles, loading, error, deleteProfile } = useProfiles();

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este perfil?')) {
      await deleteProfile(id);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Cargando perfiles...</div>;
  }

  if (error) {
    return <div className="dashboard-error">Error: {error}</div>;
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="profiles-grid">
        {profiles.length === 0 ? (
          <div className="empty-state">
            <p>No tienes perfiles aún. Crea uno para comenzar.</p>
          </div>
        ) : (
          profiles.map(profile => (
            <div key={profile.id} className="profile-card">
              <h3>{profile.name}</h3>
              <p className="profile-browser">Navegador: {profile.browser}</p>
              <p className="profile-cookies">
                Cookies: {profile.cookies?.length || 0}
              </p>
              <div className="profile-actions">
                <button className="edit-btn">Editar</button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(profile.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

