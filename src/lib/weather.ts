// External links only. The visitor chooses which official service to open.
export const weatherSources = [
  { name: 'Dirección Meteorológica de Chile', url: 'https://climatologia.meteochile.gob.cl/application/diarioe/graficoMeteogramaEstacion/200006' },
  { name: 'Armada de Chile', url: 'https://meteoarmada.directemar.cl/pronostico-bahias' },
  { name: 'SINCA', url: 'https://sinca.mma.gob.cl/index.php/region/index/id/I' },
];

export const weatherCopy: Record<string, { title: string; subtitle: string; labels: string[] }> = {
  es: {
    title: 'El tiempo en Iquique',
    subtitle: 'Consulta el pronóstico para el aeropuerto Diego Aracena. Antes de salir, revisa la fecha y la hora de validez.',
    labels: ['Pronóstico del aeropuerto', 'Pronóstico de bahías', 'Calidad del aire en Tarapacá'],
  },
  en: {
    title: 'Weather in Iquique',
    subtitle: 'The forecast is for Diego Aracena Airport. Check when each forecast applies before you set out.',
    labels: ['Airport forecast', 'Bay forecasts', 'Air quality in Tarapacá'],
  },
  zh: {
    title: '伊基克天气',
    subtitle: '天气预报以迭戈·阿拉塞纳机场为参考。出发前请核对预报的有效日期和时段。',
    labels: ['机场天气预报', '海湾预报', '塔拉帕卡大区空气质量'],
  },
  arn: {
    title: 'Küyen Iquique mew',
    subtitle: 'Iquique · Diego Aracena · Zona Norte · Tarapacá',
    labels: ['Diego Aracena · Kürüf ka mawün', 'Pronóstico Bahías · Armada de Chile', 'SINCA · Tarapacá'],
  },
};
