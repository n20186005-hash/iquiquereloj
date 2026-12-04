import source from './nearby.json';
import en from './nearby.en.json';
import zh from './nearby.zh.json';

export const nearbyLanguages = ['es', 'en', 'zh'] as const;
export type GuideLocale = (typeof nearbyLanguages)[number];
export const labels = {
  "es": {
    "back": "Alrededores de la Torre del Reloj",
    "reviewJump": "Valoración y opiniones de visitantes",
    "map": "Abrir en Google Maps",
    "resized": "Imagen redimensionada para la web",
    "explore": "Explora el lugar",
    "advice": "Consejos para la visita",
    "highlights": "Puntos destacados",
    "about": "Acerca de",
    "source": "Fuente institucional",
    "essentials": "Información para la visita",
    "address": "Dirección",
    "area": "Zona",
    "duration": "Duración orientativa",
    "terrain": "Entorno y superficie",
    "management": "Gestión o información de acceso",
    "access": "Horario o acceso",
    "admission": "Entrada",
    "hours": "Horario de visita",
    "conditions": "Horarios y condiciones de visita",
    "fees": "Entrada y tarifas",
    "transport": "Cómo llegar",
    "landscape": "Paisaje y entorno",
    "history": "Historia y patrimonio",
    "walk": "Recorrido a pie",
    "before": "Antes de la visita",
    "photos": "Dónde tomar fotos",
    "stay": "Dónde alojarse",
    "reviews": "Opiniones de visitantes",
    "reviewDescription": "En la ficha del lugar puedes consultar la valoración, las reseñas recientes y las fotos de otros visitantes.",
    "reviewGoogle": "Ver opiniones en Google Maps",
    "faq": "Preguntas frecuentes",
    "mapTitle": "Dirección y mapa",
    "suffix": "Qué ver y cómo llegar",
    "list": "Qué visitar cerca de la Torre del Reloj"
  },
  "en": {
    "back": "Around the Clock Tower",
    "reviewJump": "Ratings and visitor reviews",
    "map": "Open in Google Maps",
    "resized": "Image resized for the web",
    "explore": "Explore the site",
    "advice": "Visiting tips",
    "highlights": "Highlights",
    "about": "About",
    "source": "Official source",
    "essentials": "Visitor information",
    "address": "Address",
    "area": "Area",
    "duration": "Suggested time",
    "terrain": "Setting and surfaces",
    "management": "Management or access information",
    "access": "Hours or access",
    "admission": "Admission",
    "hours": "Visiting hours",
    "conditions": "Hours and visiting conditions",
    "fees": "Admission and fees",
    "transport": "Getting there",
    "landscape": "Landscape and setting",
    "history": "History and heritage",
    "walk": "Walking route",
    "before": "Before you go",
    "photos": "Photo spots",
    "stay": "Where to stay",
    "reviews": "Visitor reviews",
    "reviewDescription": "The place listing has ratings, recent reviews and photos shared by other visitors.",
    "reviewGoogle": "Read reviews on Google Maps",
    "faq": "Frequently asked questions",
    "mapTitle": "Address and map",
    "suffix": "Things to see and how to get there",
    "list": "Places to visit near the Clock Tower"
  },
  "zh": {
    "back": "钟楼周边景点",
    "reviewJump": "评分与游客评价",
    "map": "在 Google 地图中打开",
    "resized": "图片已调整为网页尺寸",
    "explore": "探索景点",
    "advice": "游览建议",
    "highlights": "景点特色",
    "about": "关于",
    "source": "机构资料",
    "essentials": "基本信息",
    "address": "地址",
    "area": "区域",
    "duration": "建议停留时间",
    "terrain": "环境与路面",
    "management": "管理或咨询渠道",
    "access": "开放时间或通行条件",
    "admission": "入场",
    "hours": "开放时间",
    "conditions": "开放时间与参观条件",
    "fees": "门票与收费",
    "transport": "交通方式",
    "landscape": "景观与环境",
    "history": "历史与遗产",
    "walk": "步行路线",
    "before": "游览须知",
    "photos": "拍照机位",
    "stay": "住宿建议",
    "reviews": "游客评价",
    "reviewDescription": "景点地图条目提供评分、近期评价和其他游客分享的照片。",
    "reviewGoogle": "在 Google 地图查看评价",
    "faq": "常见问题",
    "mapTitle": "地址与地图",
    "suffix": "看点与交通",
    "list": "钟楼周边值得去的地方"
  }
};
export const areas: Record<GuideLocale, Record<string, string>> = {
  "es": {
    "puerto": "Casco histórico y puerto de Iquique",
    "costa": "Costanera y dunas de Iquique",
    "salitre": "Oficinas salitreras de la pampa",
    "pampa": "Pampa y geoglifos",
    "oasis": "Oasis de Pica y Matilla",
    "costa-norte": "Costa norte de Tarapacá"
  },
  "en": {
    "puerto": "Iquique historic centre and harbour",
    "costa": "Iquique waterfront and dunes",
    "salitre": "Saltpeter works of the pampa",
    "pampa": "Pampa and geoglyphs",
    "oasis": "Pica and Matilla oases",
    "costa-norte": "Northern Tarapacá coast"
  },
  "zh": {
    "puerto": "伊基克老城与港区",
    "costa": "伊基克海岸与沙丘",
    "salitre": "潘帕硝石矿业遗址",
    "pampa": "潘帕旱原与地画",
    "oasis": "皮卡和马蒂亚绿洲",
    "costa-norte": "塔拉帕卡北部海岸"
  }
};
const translations = { en: new Map(en.map((entry) => [entry.slug, entry])), zh: new Map(zh.map((entry) => [entry.slug, entry])) };
export function placesFor(locale: GuideLocale) {
  return locale === 'es' ? source : source.filter((place) => translations[locale].has(place.slug)).map((place) => {
    const translation = translations[locale].get(place.slug);
    if (!translation) throw new Error(`Missing ${locale} translation for ${place.slug}`);
    return { ...place, ...translation };
  });
}

export function languagesFor(slug: string) {
  return nearbyLanguages.filter((lang) => lang === 'es' || translations[lang].has(slug));
}
