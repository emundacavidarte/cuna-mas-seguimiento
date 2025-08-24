import React, { useState } from 'react';
import './DashboardView.css';
import { FaUsers, FaExclamationTriangle, FaTimes, FaCheckCircle, FaCircle } from 'react-icons/fa';
import peruMapImage from './peru-map.png';
import FilterBar from '../FilterBar/FilterBar';

// --- Datos Simulados ---
const locales = [
  { id: 1, name: 'UT Tumbes - CIAI Retoñitos', status: 'Operativo', asistencia: 95, top: '13%', left: '48%' },
  { id: 2, name: 'UT Iquitos - CIAI Corazón', status: 'Cerrado', asistencia: 0, top: '28%', left: '75%' },
  { id: 3, name: 'UT Lima - CIAI Niños Felices', status: 'Operativo', asistencia: 88, top: '55%', left: '53%' },
  { id: 4, name: 'UT Arequipa - CIAI Cariñositos', status: 'Con Incidencia', asistencia: 75, top: '78%', left: '68%' },
  { id: 5, name: 'UT Cusco - CIAI Felicidad', status: 'Operativo', asistencia: 98, top: '68%', left: '72%' },
  { id: 6, name: 'UT Piura - CIAI Alegres', status: 'Operativo', asistencia: 92, top: '18%', left: '45%' },
];

const usersData = [
    { id: 1, name: 'Perez Machuca Pedro', dni: '78945612', age: 5, attendance: { 'Ene': 95, 'Feb': 98, 'Mar': 90, 'Abr': 94, 'May': 88, 'Jun': 96 }, anemia: { dosajes: 4, suplementos: 6, hb: 11.2, estado: 'Niño recuperado' }, inmunizacion: 10, cred: false, desnutricion: false, socioemocional: true, cognitiva: true, comunicativa: true, motora: true, adaptativa: true, asistenciaCIAI: 25, sesiones: [1,2,3,0], visitas: [1,1,1,0], consumoHierro: true },
    { id: 2, name: 'Quispe Flores Maria', dni: '71234567', age: 4, attendance: { 'Mar': 85, 'Abr': 89, 'May': 91, 'Jun': 93 }, anemia: { dosajes: 2, suplementos: 3, hb: 10.5, estado: 'En tratamiento' }, inmunizacion: 8, cred: true, desnutricion: false, socioemocional: true, cognitiva: false, comunicativa: true, motora: true, adaptativa: false, asistenciaCIAI: 22, sesiones: [1,1,0,0], visitas: [1,1,0,0], consumoHierro: false },
];

const getStatusColor = (status) => {
  if (status === 'Operativo') return 'var(--color-success)';
  if (status === 'Cerrado') return 'var(--color-danger)';
  if (status === 'Con Incidencia') return 'var(--color-warning)';
  return 'var(--text-secondary)';
};

// --- Componentes ---
const InteractiveMap = () => (
  <div className="map-container">
    <div className="map-image-wrapper">
      <img src={peruMapImage} alt="Mapa del Perú" className="map-image" />
    </div>
    {locales.map(local => (
      <div key={local.id} className="map-point" style={{ top: local.top, left: local.left, backgroundColor: getStatusColor(local.status) }}>
        <div className="map-tooltip"><strong>{local.name}</strong><br/>Estado: {local.status}<br/>Asistencia: {local.asistencia}%</div>
      </div>
    ))}
  </div>
);

const AttendanceProgressBar = ({ total, attended }) => {
  const percentage = (attended / total) * 100;
  return (
    <div className="progress-bar-container"><div className="progress-bar" style={{ width: `${percentage}%` }}></div></div>
  );
};

const AttendanceHistoryChart = ({ data }) => {
  const chartData = data || [...Array(5)].map((_, i) => {
    const date = new Date();
    date.setDate(new Date().getDate() - i);
    const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' }).slice(0, 3);
    const dayNumber = date.getDate();
    return { label: `${dayName} ${dayNumber}`, attendance: 85 + Math.floor(Math.random() * 11) };
  }).reverse();

  const points = chartData.map((item, index) => ({ x: index * 25, y: 100 - item.attendance, value: item.attendance }));
  const linePoints = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="history-chart-container">
      <svg className="history-chart-svg" viewBox="-10 -10 120 120">
        <polyline className="chart-line" points={linePoints} />
        {points.map((point, index) => (
          <g key={index}>
            <circle className="chart-point" cx={point.x} cy={point.y} r="3" />
            <text className="chart-point-value" x={point.x} y={point.y - 6}>{point.value}%</text>
          </g>
        ))}
      </svg>
      <div className="history-labels">
        {chartData.map(item => (<span key={item.label} className="history-day-label">{item.label}</span>))}
      </div>
    </div>
  );
};

const UserListCard = ({ onUserSelect }) => (
    <div className="card user-list-card">
        <h3>Relación de Usuarios</h3>
        <div className="user-table-container">
            <table className="user-table">
                <thead><tr><th>Nombre</th><th>DNI</th></tr></thead>
                <tbody>
                    {usersData.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td><span className="user-dni" onClick={() => onUserSelect(user)}>{user.dni}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const StatusPills = ({ count, activeCount }) => (
    <div className="status-pills">
        {[...Array(count)].map((_, i) => (
            <FaCircle key={i} className={i < activeCount ? 'active' : ''} />
        ))}
    </div>
);

const UserDetailModal = ({ user, onClose }) => {
    if (!user) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
                <div className="modal-header">
                    <h3>Seguimiento Nominal</h3>
                    <div className="modal-user-info">
                        <span><strong>Nombre:</strong> {user.name}</span>
                        <span><strong>Edad:</strong> {user.age}</span>
                        <span><strong>DNI:</strong> {user.dni}</span>
                    </div>
                </div>
                
                <div className="modal-section">
                    <h4>DIT Crecimiento</h4>
                    <div className="modal-grid">
                        <div className="dit-card"><h5>Anemia</h5><p>Dosajes: <StatusPills count={4} activeCount={user.anemia.dosajes} /><br/>Suplementos: <StatusPills count={6} activeCount={user.anemia.suplementos} /><br/><strong>Hb:</strong> {user.anemia.hb}<br/><strong>Estado:</strong> {user.anemia.estado}</p></div>
                        <div className="dit-card"><h5>Inmunización</h5><StatusPills count={10} activeCount={user.inmunizacion} /></div>
                        <div className="dit-card"><h5>CRED</h5><p>{user.cred ? 'Sí cumple' : 'Aún no disponible'}</p></div>
                        <div className="dit-card"><h5>Desnutrición</h5><p>{user.desnutricion ? 'Sí' : 'No'}</p></div>
                    </div>
                </div>

                <div className="modal-section">
                    <h4>DIT Desarrollo</h4>
                    <div className="modal-grid-5">
                        <div className="dit-card small"><h5>Socioemocional</h5><p>{user.socioemocional ? 'Sí cumple' : 'No cumple'}</p></div>
                        <div className="dit-card small"><h5>Cognitiva</h5><p>{user.cognitiva ? 'Sí cumple' : 'No cumple'}</p></div>
                        <div className="dit-card small"><h5>Comunicativa</h5><p>{user.comunicativa ? 'Sí cumple' : 'No cumple'}</p></div>
                        <div className="dit-card small"><h5>Motora</h5><p>{user.motora ? 'Sí cumple' : 'No cumple'}</p></div>
                        <div className="dit-card small"><h5>Adaptativa</h5><p>{user.adaptativa ? 'Sí cumple' : 'No cumple'}</p></div>
                    </div>
                </div>

                <div className="modal-section">
                    <h4>DIT Prestación</h4>
                    <div className="modal-grid">
                        <div className="dit-card"><h5>Asistencia al CIAI</h5><p className="big-number">{user.asistenciaCIAI} días</p></div>
                        <div className="dit-card"><h5>Sesiones</h5><StatusPills count={4} activeCount={user.sesiones.filter(s => s===1).length} /></div>
                        <div className="dit-card"><h5>Visitas</h5><StatusPills count={4} activeCount={user.visitas.filter(v => v===1).length} /></div>
                        <div className="dit-card"><h5>Consumo de hierro</h5><p>{user.consumoHierro ? <FaCheckCircle className="check-icon" /> : 'No'}</p></div>
                    </div>
                </div>

            </div>
        </div>
    );
};

const DonutChart = () => <div className="chart-placeholder">Gráfico de Anillo de Estado</div>;

const DashboardView = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="dashboard-container">
      <header className="main-header"><h1><strong>SEGUIMIENTO ASISTENCIA CIAI</strong></h1></header>
      <FilterBar />
      <div className="dashboard-layout">
        <main className="main-content">
          <InteractiveMap />
          <UserListCard onUserSelect={setSelectedUser} />
        </main>
        <aside className="sidebar">
          <h2>Resumen del Día</h2>
          <div className="sidebar-row">
            <div className="card kpi-card">
              <FaUsers size={28} className="kpi-icon" />
              <div className="kpi-info"><span className="kpi-title">Asistencia General</span><span className="kpi-value">85%</span></div>
            </div>
            <div className="card progress-card">
               <div className="progress-card-header"><span className="kpi-title">Asistencia Diaria</span><span className="progress-card-ratio">1275 / 1500</span></div>
               <AttendanceProgressBar total={1500} attended={1275} />
            </div>
          </div>
          <div className="card history-card">
            <h3>Asistencia Últimos 5 Días</h3>
            <AttendanceHistoryChart />
          </div>
          <div className="sidebar-row-condensed">
            <div className="card status-card"><h3>Estado de Locales</h3><DonutChart /></div>
            <div className="card alert-card">
              <FaExclamationTriangle size={28} className="kpi-icon-alert" />
              <div className="kpi-info"><span className="kpi-title">Alertas Críticas</span><span className="kpi-value">3</span></div>
            </div>
          </div>
        </aside>
      </div>
      <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
};

export default DashboardView;
