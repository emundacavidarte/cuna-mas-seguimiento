import React from 'react';
import './FilterBar.css';
import { FaSearch, FaFileExcel } from 'react-icons/fa';

const FilterBar = () => {
  return (
    <div className="filter-container">
      <div className="filter-grid">
        <div className="filter-item">
          <label htmlFor="fecha">Fecha</label>
          <input type="date" id="fecha" />
        </div>
        <div className="filter-item">
          <label htmlFor="department">Departamento</label>
          <select id="department">
            <option>Todos los Dept.</option>
          </select>
        </div>
        <div className="filter-item">
          <label htmlFor="ut-oct">UT/OCT</label>
          <select id="ut-oct">
            <option>Seleccione Dep.</option>
          </select>
        </div>
        <div className="filter-item">
          <label htmlFor="province">Provincia</label>
          <select id="province">
            <option>Seleccione UT</option>
          </select>
        </div>
        <div className="filter-item">
          <label htmlFor="district">Distrito</label>
          <select id="district">
            <option>Seleccione Pro.</option>
          </select>
        </div>
        <div className="filter-item">
          <label htmlFor="management-center">C. de Gestión</label>
          <select id="management-center">
            <option>Seleccione Dis.</option>
          </select>
        </div>
        <div className="filter-item">
          <label htmlFor="ciai">CIAI</label>
          <select id="ciai">
            <option>Seleccione C. de Ges.</option>
          </select>
        </div>
        <div className="filter-item">
          <label htmlFor="populated-center">C. Poblado</label>
          <select id="populated-center">
            <option>Seleccione Ce.</option>
          </select>
        </div>
      </div>
      <div className="action-buttons">
        <button className="filter-button primary">
          <FaSearch /> Filtrar
        </button>
        <button className="filter-button advanced">
          Filtros avanzados
        </button>
        <button className="filter-button excel">
          <FaFileExcel /> Descargar Excel
        </button>
      </div>
    </div>
  );
};

export default FilterBar;