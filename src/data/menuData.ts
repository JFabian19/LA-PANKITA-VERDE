export interface PriceOption { label: string; price: number; }
export interface Dish { name: string; description?: string; options: PriceOption[]; }
export interface Category { id: string; name: string; eyebrow?: string; items: Dish[]; }

const sizes = (portion?: number, half?: number, full?: number): PriceOption[] => [
  portion ? { label: 'Porción', price: portion } : null,
  half ? { label: '1/2 fuente', price: half } : null,
  full ? { label: 'Fuente', price: full } : null,
].filter(Boolean) as PriceOption[];
const single = (price: number, label = 'Unidad'): PriceOption[] => [{ label, price }];

export const MENU: Category[] = [
  { id: 'ceviches', name: 'Ceviches', eyebrow: 'Frescos del mar', items: [
    { name: 'Ceviche “La Pankita”', options: sizes(undefined, undefined, 58) },
    { name: 'Ceviche 5 Sabores', options: sizes(undefined, undefined, 62) },
    { name: 'Ceviche de Pescado', options: sizes(28, 46, 58) },
    { name: 'Ceviche Mixto', options: sizes(31, 48, 61) },
    { name: 'Ceviche de Mero', options: sizes(48, 62, 75) },
    { name: 'Ceviche Cabrillón', options: sizes(48, 62, 75) },
    { name: 'Ceviche de Congrio Rojo', options: sizes(41, 52, 66) },
    { name: 'Ceviche de Congrio Gato', options: sizes(38, 49, 63) },
    { name: 'Ceviche de Conchas Negras', options: sizes(38, 52, 65) },
    { name: 'Ceviche de Langostinos', options: sizes(33, 48, 60) },
    { name: 'Ceviche de Conchas con Pescado', options: sizes(39, 52, 62) },
    { name: 'Ceviche de Conchas con Langostino', options: sizes(35, 48, 59) },
    { name: 'Ceviche de Conchas con Mero', options: sizes(48, 62, 75) },
    { name: 'Tiradito', options: sizes(32, 45, 58) },
    { name: 'Ceviche de Caballa', options: sizes(32, 46) },
    { name: 'Ceviche Filete de Cachema', options: sizes(32, 45, 56) },
    { name: 'Ceviche de Percebes', options: sizes(35, 45, 55) },
    { name: 'Ceviche de Conchas al Natural', options: sizes(34, 44) },
  ]},
  { id: 'arroces', name: 'Arroces', eyebrow: 'Sabor norteño', items: [
    { name: 'Arroz con Langostinos', options: sizes(34, 46, 56) },
    { name: 'Arroz con Mariscos', options: sizes(32, 43, 58) },
    { name: 'Arroz con Conchas Negras', options: sizes(32, 42, 56) },
    { name: 'Chaufa de Mariscos', options: sizes(32, 42, 54) },
  ]},
  { id: 'chicharrones', name: 'Chicharrones y jaleas', eyebrow: 'Dorados y crocantes', items: [
    { name: 'Chicharrón de Pescado', options: sizes(35, 49, 61) },
    { name: 'Chicharrón Mixto', options: sizes(38, 51, 66) },
    { name: 'Chicharrón de Calamar', options: sizes(35, 50, 62) },
    { name: 'Chicharrón de Langostino', options: sizes(38, 47, 52) },
    { name: 'Chicharrón de Pollo', options: sizes(30, 44, 55) },
    { name: 'Cabrillón Frito con Patacones', options: sizes(undefined, 55, 69) },
    { name: 'Jalea de Pescado', options: sizes(undefined, 43, 53) },
    { name: 'Jalea Mixta', options: sizes(undefined, 48, 58) },
    { name: 'Trío Marino', options: sizes(undefined, undefined, 82) },
    { name: 'Dúo Marino', options: sizes(undefined, undefined, 52) },
  ]},
  { id: 'sudados', name: 'Sudados', eyebrow: 'Calientitos', items: [
    { name: 'Sudado de Mero', options: sizes(48, undefined, 69) },
    { name: 'Sudado de Cabrillón', options: sizes(48, undefined, 69) },
    { name: 'Sudado de Congrio', options: sizes(48, undefined, 75) },
    { name: 'Parihuela', options: sizes(54, undefined, 65) },
    { name: 'Pasado de Mero / Cabrillón', options: sizes(48, undefined, 69) },
  ]},
  { id: 'chupes', name: 'Chupes', eyebrow: 'Cremosos', items: [
    { name: 'Chupe de Pescado', options: sizes(22, undefined, 35) },
    { name: 'Chupe de Cangrejos', options: sizes(22, undefined, 35) },
    { name: 'Chupe de Langostino', options: sizes(22, undefined, 35) },
  ]},
  { id: 'criolla', name: 'Comida Criolla', eyebrow: 'Porción · 1/2 fuente · Fuente', items: [
    { name: 'Conchas Asadas', options: sizes(31, 45) },
    { name: 'Cachemas Encebolladas', options: sizes(38, 52, 65) },
    { name: 'Seco de Chavelo', options: sizes(32, 44, 55) },
    { name: 'Carne Aliñada', options: sizes(33, 45, 60) },
    { name: 'Costillas de Chancho', options: sizes(33, 45, 58) },
    { name: 'Majado de Yuca', options: sizes(29, 41, 52) },
    { name: 'Ronda Criolla', options: sizes(undefined, 46, 65) },
    { name: 'Majado de Yuca con Costillas', options: sizes(undefined, 48, 63) },
    { name: 'Majariscos', options: sizes(33, 45) },
  ]},
  { id: 'almuerzos', name: 'Almuerzos', eyebrow: 'Todos los días', items: [
    { name: 'Lomito Saltado', options: single(21, 'Plato') },
    { name: 'Filete de Pescado con Papas Fritas', options: single(21, 'Plato') },
    { name: 'Pollo a la Plancha con Papas Fritas', options: single(21, 'Plato') },
    { name: 'Carne Aliñada', options: single(21, 'Plato') },
  ]},
  { id: 'fin-de-semana', name: 'Sábado y Domingo', eyebrow: 'Especiales de fin de semana', items: [
    { name: 'Arroz con Cabrito', options: single(20, 'Plato') },
    { name: 'Arroz con Pato', options: single(24, 'Plato') },
    { name: 'Pavo con Tallarín', options: single(26, 'Plato') },
  ]},
  { id: 'especiales', name: 'Especiales', eyebrow: 'De la casa', items: [
    { name: 'Enrollado de Mariscos', options: single(53, 'Plato') },
    { name: 'Patacones a lo Macho', options: single(53, 'Plato') },
    { name: 'Mero en Salsa de Ajo', options: single(53, 'Plato') },
    { name: 'Mero a lo Macho', options: single(53, 'Plato') },
  ]},
  { id: 'bebidas', name: 'Bebidas', eyebrow: 'Para acompañar', items: [
    { name: 'Cristal / Pilsen', options: single(9) },
    { name: 'Trigo / Negra', options: single(10) },
    { name: 'Chicha / Maracuyá', options: single(15) },
    { name: 'Clarito Helado', options: single(15) },
    { name: 'Gaseosa Gordita', options: single(5) },
    { name: 'Gaseosa 1/2 Lt.', options: single(4) },
    { name: 'Gaseosa 1 Lt.', options: single(6) },
    { name: 'Gaseosa 1 1/2 Lt.', options: single(10) },
    { name: 'Gaseosa 3 Lt.', options: single(18) },
    { name: 'Agua sin gas / con gas', options: single(3) },
  ]},
  { id: 'guarniciones', name: 'Guarniciones', eyebrow: 'Extras', items: [
    { name: 'Arroz / Yuca / Camote / Chifles', options: single(4, 'Porción') },
    { name: 'Papas Fritas', options: single(5, 'Porción') },
  ]},
];
