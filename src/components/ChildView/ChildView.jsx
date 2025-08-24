import React from 'react';
import './ChildView.css';
import userAvatar from './avatar.png'; // Placeholder avatar

const AttendanceCalendar = () => <div className="calendar-placeholder">Calendario de Asistencia</div>;

const ChildView = () => {
  return (
    <div className="child-view-container">
       <p className="breadcrumbs">... &gt; SCD "Mi Pequeño Sol" &gt; Ana Sofía Pérez</p>
       <div className="child-view-layout">
         <aside className="child-sidebar">
           <div className="card profile-card">
             <img src={userAvatar} alt="Avatar" className="profile-avatar"/>
             <h2>Ana Sofía Pérez</h2>
             <p><strong>Edad:</strong> 4 años</p>
             <p><strong>Ingreso:</strong> 15/02/2024</p>
             <p><strong>Apoderado:</strong> Julia Torres</p>
           </div>
           <div className="card kpi-child-card">
              <h4>% Asistencia Histórica</h4>
              <p>92%</p>
           </div>
           <div className="card kpi-child-card alert">
              <h4>Inasistencias Consecutivas</h4>
              <p>0</p>
           </div>
         </aside>

         <main className="child-main-content">
           <div className="card">
             <h2>Historial de Asistencia</h2>
             <AttendanceCalendar />
           </div>
         </main>
       </div>
    </div>
  );
};

export default ChildView;