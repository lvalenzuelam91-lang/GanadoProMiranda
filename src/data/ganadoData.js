// src/data/ganadoData.js

export const lotesEngordeIniciales = [
  {
    id: 'LOT-001',
    nombre: 'Lote Recepción Noviembre',
    fechaRecepcion: '2026-10-15',
    cabezasIniciales: 20,
    cabezasActuales: 20,
    pesoPromedioInicial: 240, // kg
    pesoPromedioActual: 295,  // kg
    etapa: 'Desarrollo',      // Recepción | Desarrollo | Finalización | Vendido
    fechaEstimadaSalida: '2027-02-15',
  }
];

export const pieDeCriaInicial = [
  // 5 Vacas actuales
  {
    id: 'VAC-01',
    arete: 'MX-250101',
    nombre: 'Paloma',
    categoria: 'Vaca',
    sexo: 'Hembra',
    raza: 'Simmental',
    fechaNacimiento: '2021-03-10',
    pesoNacer: 38,
    pesoDestete: 210,
    padre: 'Semental Simmental #4',
    madre: 'Vaca Base #12',
    numeroPartos: 2,
    estadoReproductivo: 'Preñada', // Vacía | Servida | Preñada | Lactando
    fechaPrenez: '2026-04-20',
    fechaUltimoParto: '2025-05-12',
    vacunas: [
      { nombre: 'Derriengue', fecha: '2026-06-01', proxima: '2027-06-01' },
      { nombre: 'Bacterina 8 vías', fecha: '2026-08-15', proxima: '2027-02-15' }
    ]
  },
  {
    id: 'VAC-02',
    arete: 'MX-250102',
    nombre: 'Suiza',
    categoria: 'Vaca',
    sexo: 'Hembra',
    raza: 'Suiza Americana',
    fechaNacimiento: '2020-11-05',
    pesoNacer: 36,
    pesoDestete: 205,
    padre: 'Desconocido',
    madre: 'Desconocida',
    numeroPartos: 3,
    estadoReproductivo: 'Lactando',
    fechaPrenez: null,
    fechaUltimoParto: '2026-07-18',
    vacunas: []
  },
  {
    id: 'VAC-03',
    arete: 'MX-250103',
    nombre: 'Estrella',
    categoria: 'Vaca',
    sexo: 'Hembra',
    raza: 'Cruza Gir x Brahman',
    fechaNacimiento: '2021-08-22',
    pesoNacer: 34,
    pesoDestete: 195,
    padre: 'Toro Gir',
    madre: 'Vaca Brahman',
    numeroPartos: 2,
    estadoReproductivo: 'Preñada',
    fechaPrenez: '2026-06-10',
    fechaUltimoParto: '2025-07-01',
    vacunas: []
  },
  {
    id: 'VAC-04',
    arete: 'MX-250104',
    nombre: 'Canela',
    categoria: 'Vaca',
    sexo: 'Hembra',
    raza: 'Cruza Gir x Brahman',
    fechaNacimiento: '2022-01-14',
    pesoNacer: 35,
    pesoDestete: 198,
    padre: 'Toro Gir',
    madre: 'Vaca Brahman',
    numeroPartos: 1,
    estadoReproductivo: 'Vacía',
    fechaPrenez: null,
    fechaUltimoParto: '2026-01-20',
    vacunas: []
  },
  {
    id: 'VAC-05',
    arete: 'MX-250105',
    nombre: 'Luna',
    categoria: 'Vaca',
    sexo: 'Hembra',
    raza: 'Cruza Gir x Brahman',
    fechaNacimiento: '2022-02-02',
    pesoNacer: 33,
    pesoDestete: 190,
    padre: 'Toro Gir',
    madre: 'Vaca Brahman',
    numeroPartos: 1,
    estadoReproductivo: 'Lactando',
    fechaPrenez: null,
    fechaUltimoParto: '2026-08-05',
    vacunas: []
  },
  // 1 Vaquilla
  {
    id: 'VAQ-01',
    arete: 'MX-250201',
    nombre: 'Mora',
    categoria: 'Vaquilla',
    sexo: 'Hembra',
    raza: 'Cruza Gir x Brahman',
    fechaNacimiento: '2024-09-12',
    pesoNacer: 32,
    pesoDestete: 185,
    padre: 'Toro Gir',
    madre: 'VAC-03 (Estrella)',
    numeroPartos: 0,
    estadoReproductivo: 'Vacía',
    fechaPrenez: null,
    fechaUltimoParto: null,
    vacunas: []
  },
  // 1 Becerro y 1 Becerra
  {
    id: 'BEC-01',
    arete: 'MX-260301',
    nombre: 'Toro Jr',
    categoria: 'Becerro',
    sexo: 'Macho',
    raza: 'Cruza Gir x Brahman',
    fechaNacimiento: '2026-07-18',
    pesoNacer: 35,
    pesoDestete: null, // Aún sin destetar
    padre: 'Semental Gir',
    madre: 'VAC-02 (Suiza)',
    numeroPartos: 0,
    estadoReproductivo: 'N/A',
    fechaPrenez: null,
    fechaUltimoParto: null,
    vacunas: []
  },
  {
    id: 'BEC-02',
    arete: 'MX-260302',
    nombre: 'Chispita',
    categoria: 'Becerra',
    sexo: 'Hembra',
    raza: 'Cruza Gir x Brahman',
    fechaNacimiento: '2026-08-05',
    pesoNacer: 31,
    pesoDestete: null,
    padre: 'Semental Brahman',
    madre: 'VAC-05 (Luna)',
    numeroPartos: 0,
    estadoReproductivo: 'N/A',
    fechaPrenez: null,
    fechaUltimoParto: null,
    vacunas: []
  }
];

// Utilidad: Calcula fecha probable de parto (+283 días desde fecha de preñez)
export function calcularFechaProbableParto(fechaPrenez) {
  if (!fechaPrenez) return '—';
  const fecha = new Date(fechaPrenez + 'T00:00:00');
  fecha.setDate(fecha.getDate() + 283);
  return fecha.toISOString().split('T')[0];
}
