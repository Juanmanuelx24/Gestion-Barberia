

import '../styles/DashboardStats.css';

function DashboardStats({ stats }) {
  // Formatear ingresos con punto como separador de miles (ej: 75.000)
  const ingresosFormateados = stats?.ingresosTotales
    ? stats.ingresosTotales.toLocaleString('es-CO')
    : '0';
  return (
    <div className="stats-container">
      <div className="stat-card">
        <i className="fas fa-calendar-check"></i>
        <h3>Citas Totales</h3>
        <p className="stat-number">{stats?.totalCitas || 0}</p>
      </div>
      <div className="stat-card">
        <i className="fas fa-money-bill-wave"></i>
        <h3>Ingresos Totales</h3>
        <p className="stat-number">${ingresosFormateados}</p>
      </div>
      <div className="stat-card">
        <i className="fas fa-user-friends"></i>
        <h3>Barberos Activos</h3>
        <p className="stat-number">{stats?.totalBarberos || 0}</p>
      </div>
      <div className="stat-card">
        <i className="fas fa-clock"></i>
        <h3>Citas Pendientes</h3>
        <p className="stat-number">{stats?.citasPendientes || 0}</p>
      </div>
      <div className="stat-card">
        <i className="fas fa-check-circle"></i>
        <h3>Citas Completadas</h3>
        <p className="stat-number">{stats?.citasCompletadas || 0}</p>
      </div>
      <div className="stat-card">
        <i className="fas fa-times-circle"></i>
        <h3>Citas Canceladas</h3>
        <p className="stat-number">{stats?.citasCanceladas || 0}</p>
      </div>
      <div className="stat-card">
        <i className="fas fa-check-double"></i>
        <h3>Citas Confirmadas</h3>
        <p className="stat-number">{stats?.citasConfirmadas || 0}</p>
      </div>
    </div>
  );
}

export default DashboardStats;
