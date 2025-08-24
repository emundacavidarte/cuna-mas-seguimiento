import React from 'react';
import './App.css';
import DashboardView from './components/Dashboard/DashboardView';
// import LocalView from './components/LocalView/LocalView';
// import ChildView from './components/ChildView/ChildView';

function App() {
  return (
    <div className="App">
      {/* Aquí le decimos a la app que muestre nuestro Dashboard */}
      <DashboardView />
    </div>
  );
}

export default App;