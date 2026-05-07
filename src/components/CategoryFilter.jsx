import React from 'react';
import './CategoryFilter.css';

export function CategoryFilter({ categorias, categoriaSeleccionada, setCategoriaSeleccionada }) {
  return (
    <div className="filter-container">
      <button 
        className={categoriaSeleccionada === null ? 'active' : ''} 
        onClick={() => setCategoriaSeleccionada(null)}
      >
        Todos
      </button>
      
      {categorias.map(cat => (
        <button 
          key={cat.id} 
          className={categoriaSeleccionada === cat.id ? 'active' : ''}
          onClick={() => setCategoriaSeleccionada(cat.id)}
        >
          {cat.nombre}
        </button>
      ))}
    </div>
  );
}