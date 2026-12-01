// src/components/FichaPieCria.jsx
import React, { useState } from 'react';
import { calcularFechaProbableParto } from '../data/ganadoData';

export default function FichaPieCria({ animal, onClose, onUpdate }) {
  const [nuevaVacuna, setNuevaVacuna] = useState({ nombre: '', fecha: '', proxima: '' });

  const agregarVacuna = (e) => {
    e.preventDefault();
    if (!nuevaVacuna.nombre || !nuevaVacuna.fecha) return;
    const actualizado = {
      ...animal,
      vacunas: [...animal.vacunas, nuevaVacuna]
    };
    onUpdate(actualizado);
    setNuevaVacuna({ nombre: '', fecha: '', proxima: '' });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-xl">
        <div className="flex justify-between items-start border-b pb-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {animal.nombre} <span className="text-sm font-normal text-gray-500">({animal.arete})</span>
            </h2>
            <p className="text-sm text-gray-600">
              {animal.categoria} • {animal.raza} • {animal.sexo}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 font-bold text-lg">
            ✕
          </button>
        </div>

        {/* Genealogía y Pesos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm bg-gray-50 p-4 rounded-xl">
          <div><span className="text-gray-500 block">Nacimiento</span><strong>{animal.fechaNacimiento}</strong></div>
          <div><span className="text-gray-500 block">Peso al Nacer</span><strong>{animal.pesoNacer ? `${animal.pesoNacer} kg` : '—'}</strong></div>
          <div><span className="text-gray-500 block">Peso al Destete</span><strong>{animal.pesoDestete ? `${animal.pesoDestete} kg` : 'Pendiente'}</strong></div>
          <div><span className="text-gray-500 block">Padre</span><strong>{animal.padre}</strong></div>
          <div><span className="text-gray-500 block">Madre</span><strong>{animal.madre}</strong></div>
          <div><span className="text-gray-500 block">N° de Partos</span><strong>{animal.numeroPartos}</strong></div>
        </div>

        {/* Control Reproductivo */}
        {animal.sexo === 'Hembra' && (
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-800">Control Reproductivo</h3>
            <div className="grid grid-cols-3 gap-3 text-sm border p-3 rounded-lg">
              <div><span className="text-gray-500 block">Estado</span><strong>{animal.estadoReproductivo}</strong></div>
              <div><span className="text-gray-500 block">Fecha Preñez</span><strong>{animal.fechaPrenez || '—'}</strong></div>
              <div><span className="text-gray-500 block">Prob. Parto</span><strong>{calcularFechaProbableParto(animal.fechaPrenez)}</strong></div>
            </div>
          </div>
        )}

        {/* Historial de Vacunas */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800">Vacunas y Sanidad</h3>
          {animal.vacunas.length === 0 ? (
            <p className="text-sm text-gray-500">Sin vacunas registradas.</p>
          ) : (
            <ul className="divide-y border rounded-lg text-sm">
              {animal.vacunas.map((v, idx) => (
                <li key={idx} className="p-2.5 flex justify-between">
                  <span className="font-medium">{v.nombre}</span>
                  <span className="text-gray-500">Aplicada: {v.fecha} | Próx: {v.proxima || '—'}</span>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={agregarVacuna} className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2">
            <input
              type="text"
              placeholder="Vacuna (ej. Derriengue)"
              value={nuevaVacuna.nombre}
              onChange={(e) => setNuevaVacuna({ ...nuevaVacuna, nombre: e.target.value })}
              className="border rounded-lg px-3 py-1.5 text-sm sm:col-span-2"
            />
            <input
              type="date"
              value={nuevaVacuna.fecha}
              onChange={(e) => setNuevaVacuna({ ...nuevaVacuna, fecha: e.target.value })}
              className="border rounded-lg px-2 py-1.5 text-sm"
            />
            <button
              type="submit"
              className="bg-emerald-600 text-white rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-emerald-700"
            >
              + Agregar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
