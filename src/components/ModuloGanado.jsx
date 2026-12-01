// src/components/ModuloGanado.jsx
import React, { useState } from 'react';
import {
  lotesEngordeIniciales,
  pieDeCriaInicial,
  calcularFechaProbableParto
} from '../data/ganadoData';
import FichaPieCria from './FichaPieCria';

export default function ModuloGanado() {
  const [vistaActiva, setVistaActiva] = useState('pie_cria'); // 'engorde' | 'pie_cria'
  const [lotes] = useState(lotesEngordeIniciales);
  const [hato, setHato] = useState(pieDeCriaInicial);
  const [animalSeleccionado, setAnimalSeleccionado] = useState(null);

  // KPIs rápidos de Pie de Cría
  const totalPieCria = hato.length;
  const vacasPrenadas = hato.filter((a) => a.estadoReproductivo === 'Preñada').length;
  const criasActivas = hato.filter(
    (a) => a.categoria === 'Becerro' || a.categoria === 'Becerra'
  ).length;

  const actualizarAnimal = (animalActualizado) => {
    setHato((prev) =>
      prev.map((item) => (item.id === animalActualizado.id ? animalActualizado : item))
    );
    setAnimalSeleccionado(animalActualizado);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Encabezado y Selector de Módulo */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Control Ganadero</h1>
          <p className="text-sm text-gray-500">
            Gestión integral de lotes de engorde y hato de pie de cría
          </p>
        </div>

        <div className="inline-flex rounded-lg bg-gray-100 p-1">
          <button
            onClick={() => setVistaActiva('engorde')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition ${
              vistaActiva === 'engorde'
                ? 'bg-white text-emerald-700 shadow'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Lotes de Engorde ({lotes.length})
          </button>
          <button
            onClick={() => setVistaActiva('pie_cria')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition ${
              vistaActiva === 'pie_cria'
                ? 'bg-white text-emerald-700 shadow'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pie de Cría ({totalPieCria})
          </button>
        </div>
      </div>

      {/* VISTA 1: LOTES DE ENGORDE */}
      {vistaActiva === 'engorde' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lotes.map((lote) => (
            <div key={lote.id} className="border rounded-xl p-5 bg-white shadow-sm space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold text-gray-400">{lote.id}</span>
                  <h2 className="text-lg font-bold text-gray-800">{lote.nombre}</h2>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800">
                  {lote.etapa}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 pt-2 border-t">
                <p><strong>Cabezas:</strong> {lote.cabezasActuales}</p>
                <p><strong>Recepción:</strong> {lote.fechaRecepcion}</p>
                <p><strong>Peso Ini:</strong> {lote.pesoPromedioInicial} kg</p>
                <p><strong>Peso Act:</strong> {lote.pesoPromedioActual} kg</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VISTA 2: GANADO DE PIE DE CRÍA */}
      {vistaActiva === 'pie_cria' && (
        <div className="space-y-6">
          {/* Tarjetas de Resumen */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border rounded-xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 uppercase font-semibold">Total Hato</p>
              <p className="text-2xl font-bold text-gray-900">{totalPieCria} cabezas</p>
            </div>
            <div className="bg-white border rounded-xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 uppercase font-semibold">Vacas Preñadas</p>
              <p className="text-2xl font-bold text-emerald-700">{vacasPrenadas}</p>
            </div>
            <div className="bg-white border rounded-xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 uppercase font-semibold">Crías (Becerros/as)</p>
              <p className="text-2xl font-bold text-blue-700">{criasActivas}</p>
            </div>
          </div>

          {/* Tabla del Hato */}
          <div className="overflow-x-auto bg-white border rounded-xl shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b">
                <tr>
                  <th className="p-3">Arete / Nombre</th>
                  <th className="p-3">Categoría</th>
                  <th className="p-3">Raza / Cruza</th>
                  <th className="p-3">Partos</th>
                  <th className="p-3">Estado Reprod.</th>
                  <th className="p-3">Prob. Parto</th>
                  <th className="p-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {hato.map((animal) => (
                  <tr key={animal.id} className="hover:bg-gray-50">
                    <td className="p-3">
                      <div className="font-semibold text-gray-900">{animal.nombre}</div>
                      <div className="text-xs text-gray-500">{animal.arete}</div>
                    </td>
                    <td className="p-3">{animal.categoria}</td>
                    <td className="p-3">{animal.raza}</td>
                    <td className="p-3">{animal.numeroPartos}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          animal.estadoReproductivo === 'Preñada'
                            ? 'bg-emerald-100 text-emerald-800'
                            : animal.estadoReproductivo === 'Lactando'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {animal.estadoReproductivo}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-xs">
                      {calcularFechaProbableParto(animal.fechaPrenez)}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setAnimalSeleccionado(animal)}
                        className="text-emerald-700 hover:underline font-medium"
                      >
                        Ver Ficha
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal de Ficha Individual */}
      {animalSeleccionado && (
        <FichaPieCria
          animal={animalSeleccionado}
          onClose={() => setAnimalSeleccionado(null)}
          onUpdate={actualizarAnimal}
        />
      )}
    </div>
  );
}
