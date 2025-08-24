import React from 'react';
import './DashboardView.css';
import { FaUsers, FaExclamationTriangle } from 'react-icons/fa';
import peruMapImage from './peru-map.png'; // Importamos la imagen del mapa

// --- Datos Simulados de los Locales ---
const locales = [
  { id: 1, name: 'SCD Angelitos', status: 'Operativo', asistencia: 95, top: '25%', left: '30%' },
  { id: 2, name: 'SCD Mi Futuro', status: 'Cerrado', asistencia: 0, top: '45%', left: '22%' },
  { id: 3, name: 'SCD Semillitas', status: 'Operativo', asistencia: 88, top: '60%', left: '28%' },
  { id: 4, name: 'SCD Rayito de Luz', status: 'Con Incidencia', asistencia: 75, top: '75%', left: '35%' },
  { id: 5, name: 'SCD Creciendo', status: 'Operativo', asistencia: 98, top: '55%', left: '45%' },
];

const getStatusColor = (status) => {
  if (status === 'Operativo') return 'var(--color-success)';
  if (status === 'Cerrado') return 'var(--color-danger)';
  if (status === 'Con Incidencia') return 'var(--color-warning)';
  return 'var(--text-secondary)';
};

// --- Componente del Mapa Interactivo ---
const InteractiveMap = () => (
  <div className="map-container">
    <img src={peruMapImage} alt="Mapa del Perú" className="map-image" />
    {locales.map(local => (
      <div 
        key={local.id} 
        className="map-point" 
        style={{ top: local.top, left: local.left, backgroundColor: getStatusColor(local.status) }}
      >
        <div className="map-tooltip">
          <strong>{local.name}</strong><br />
          Estado: {local.status}<br />
          Asistencia: {local.asistencia}%
        </div>
      </div>
    ))}
  </div>
);

const DonutChart = () => <div className="chart-placeholder">Gráfico de Anillo de Estado</div>;

const DashboardView = () => {
  return (
    <div className="dashboard-container">
      <header className="main-header">
        <h1>Módulo de Prestación - Seguimiento Diario</h1>
      </header>
      
      <div className="dashboard-layout">
        <main className="main-content">
          <InteractiveMap />
        </main>
        
        <aside className="sidebar">
          <h2>Resumen del Día</h2>
          <div className="card kpi-card">
            <FaUsers size={32} className="kpi-icon" />
            <div className="kpi-info">
              <span className="kpi-title">Asistencia General</span>
              <span className="kpi-value">85%</span>
            </div>
          </div>
          
          <div className="card">
            <h3>Estado de Locales</h3>
            <DonutChart />
          </div>
          
          <div className="card alert-card">
            <FaExclamationTriangle size={32} className="kpi-icon-alert" />
             <div className="kpi-info">
              <span className="kpi-title">Alertas Críticas</span>
              <span className="kpi-value">3</span>
            </div>
          </div>
          
          <div className="card">
             <h3>Alertas Recientes</h3>
             <ul className="alert-list">
                <li><a href="#">SCD 'Rayito de Luz' no ha reportado apertura.</a></li>
                <li><a href="#">SCD 'Semillitas' con asistencia inusualmente baja.</a></li>
             </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DashboardView;