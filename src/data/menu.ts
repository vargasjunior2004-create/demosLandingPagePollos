export type MenuCategoryId =
  | 'pollos'
  | 'hamburguesas'
  | 'alitas'
  | 'combos'
  | 'bebidas'
  | 'complementos';

export interface ProductItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  categoryLabel: string;
  description: string;
  price: number;
  tag?: string;
  featured?: boolean;
  servings?: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  originalPrice?: number;
  isTextCard?: boolean;
  accentNote?: string;
}

export interface PromotionItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  savingsLabel: string;
  schedule: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  productToAdd: ProductItem;
}

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_brasa_pollo_1798591524520.jpg',
  polloEntero: '/src/assets/images/product_pollo_entero_1798591525065.jpg',
  hamburguesa: '/src/assets/images/product_hamburguesa_1798591525239.jpg',
  alitasBbq: '/src/assets/images/product_alitas_bbq_1798591525746.jpg',
  comboFamiliar: '/src/assets/images/product_combo_papas_1798591526237.jpg',
  parrilla: '/src/assets/images/experience_parrilla_1798591525231.jpg',
} as const;

export const RESTAURANT_INFO = {
  name: 'BRASA HOUSE',
  whatsappDisplay: '+591 7742 8190',
  whatsappNumber: '59177428190',
  address: 'Av. Cristo Redentor esq. 4to Anillo, Patio Gastronómico',
  city: 'Santa Cruz de la Sierra, Bolivia',
  hoursWeekday: 'Mar – Jue · 12:00 a 22:30',
  hoursWeekend: 'Vie – Dom · 12:00 a 23:30',
  hoursMonday: 'Lun · 18:00 a 22:30',
  email: 'pedidos@brasahouse.bo',
  instagram: '@brasahouse.bo',
  deliveryFreeFrom: 150,
} as const;

export const MENU_CATEGORIES: Array<{
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}> = [
  {
    id: 'pollos',
    label: 'Pollos',
    subtitle: 'Marinado artesanal de 24 horas y cocción lenta sobre carbón vegetal.',
  },
  {
    id: 'hamburguesas',
    label: 'Hamburguesas',
    subtitle: 'Cortes smash sellados al hierro con pan brioche horneado cada mañana.',
  },
  {
    id: 'alitas',
    label: 'Alitas',
    subtitle: 'Crujientes por fuera, jugosas por dentro y glaseadas al momento.',
  },
  {
    id: 'combos',
    label: 'Combos',
    subtitle: 'Banquetes generosos pensados para compartir alrededor de la mesa.',
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    subtitle: 'Gaseosas bien heladas, limonadas frescas y cervezas de la casa.',
  },
  {
    id: 'complementos',
    label: 'Complementos',
    subtitle: 'Guarniciones crocantes y salsas ahumadas preparadas diariamente.',
  },
];

export const MENU_PRODUCTS: ProductItem[] = [
  // POLLOS
  {
    id: 'pollo-entero',
    name: 'Pollo entero a la brasa',
    category: 'pollos',
    categoryLabel: 'Pollos',
    description: 'Piel dorada y crujiente con especias ahumadas, acompañado de ají de la casa, salsa de ajo y limones frescos.',
    price: 88,
    tag: 'Más pedido',
    featured: true,
    servings: '3–4 personas',
    image: BRAND_IMAGES.polloEntero,
    imageAlt: 'Pollo entero a la brasa dorado sobre tabla de madera oscura con salsas artesanales',
    imageClassName: 'object-center',
  },
  {
    id: 'medio-pollo',
    name: 'Medio pollo',
    category: 'pollos',
    categoryLabel: 'Pollos',
    description: 'Pechuga y pierna jugosas al carbón con hierbas aromáticas, papas rústicas sazonadas y doble salsa.',
    price: 48,
    tag: 'Clásico',
    featured: true,
    servings: '1–2 personas',
    image: BRAND_IMAGES.polloEntero,
    imageAlt: 'Porción de medio pollo a la brasa con especias y salsa de ají',
    imageClassName: 'object-[34%_44%] scale-[1.24]',
  },
  {
    id: 'cuarto-pollo-brasa',
    name: 'Cuarto de pollo ejecutivo',
    category: 'pollos',
    categoryLabel: 'Pollos',
    description: 'Elección de pierna o pechuga a la brasa con papas fritas doradas, ensalada fresca y salsa de ajo.',
    price: 29,
    servings: '1 persona',
    image: BRAND_IMAGES.polloEntero,
    imageAlt: 'Cuarto de pollo a la brasa recién salido de la parrilla',
    imageClassName: 'object-[68%_50%] scale-[1.18]',
  },

  // HAMBURGUESAS
  {
    id: 'hamburguesa-especial',
    name: 'Hamburguesa especial',
    category: 'hamburguesas',
    categoryLabel: 'Hamburguesas',
    description: 'Doble carne smash, cheddar madurado fundido, tocino crocante, cebolla caramelizada y salsa chipotle en brioche.',
    price: 46,
    tag: 'Popular',
    featured: true,
    servings: 'Con papas',
    image: BRAND_IMAGES.hamburguesa,
    imageAlt: 'Hamburguesa doble especial con queso cheddar derretido, tocino y salsa chipotle en pan brioche',
    imageClassName: 'object-center',
  },
  {
    id: 'burger-brasa-pollo',
    name: 'Burger crispy ahumada',
    category: 'hamburguesas',
    categoryLabel: 'Hamburguesas',
    description: 'Contramuslo marinado a la brasa y empanizado fino, coleslaw crocante, pepinillos y mayo de lima.',
    price: 42,
    servings: 'Con papas',
    image: BRAND_IMAGES.hamburguesa,
    imageAlt: 'Hamburguesa de pollo crocante con coleslaw y salsa especial',
    imageClassName: 'object-[52%_36%] scale-[1.15]',
  },
  {
    id: 'burger-fuego-doble',
    name: 'Doble fuego BBQ',
    category: 'hamburguesas',
    categoryLabel: 'Hamburguesas',
    description: 'Doble medallón a la plancha, glaseado BBQ ahumado, doble queso cheddar, aros crocantes y jalapeño encurtido.',
    price: 52,
    tag: 'Intensa',
    servings: 'Con papas',
    image: BRAND_IMAGES.hamburguesa,
    imageAlt: 'Hamburguesa doble fuego con salsa BBQ y jalapeño',
    imageClassName: 'object-[48%_62%] scale-[1.18]',
  },

  // ALITAS
  {
    id: 'alitas-bbq',
    name: 'Alitas BBQ',
    category: 'alitas',
    categoryLabel: 'Alitas',
    description: '10 alitas crocantes bañadas en reducción BBQ ahumada, ajonjolí tostado, cebollín fresco y dip ranch cremoso.',
    price: 44,
    tag: 'Favorita',
    featured: true,
    servings: '10 piezas',
    image: BRAND_IMAGES.alitasBbq,
    imageAlt: 'Alitas BBQ brillantes con semillas de sésamo, cebollín y salsa ranch',
    imageClassName: 'object-center',
  },
  {
    id: 'alitas-picantes-brasa',
    name: 'Alitas diablo miel',
    category: 'alitas',
    categoryLabel: 'Alitas',
    description: '10 alitas glaseadas en miel de caña picante con ají amarillo ahumado y toque de limón quemado.',
    price: 46,
    tag: 'Picante medio',
    servings: '10 piezas',
    image: BRAND_IMAGES.alitasBbq,
    imageAlt: 'Alitas glaseadas en miel picante con limón asado',
    imageClassName: 'object-[36%_40%] scale-[1.2]',
  },
  {
    id: 'alitas-mix-20',
    name: 'Tabla de 20 alitas',
    category: 'alitas',
    categoryLabel: 'Alitas',
    description: 'Elige dos salsas: BBQ ahumada, miel picante o ajo parmesano. Incluye bastones de apio y doble dip.',
    price: 78,
    servings: 'Para compartir',
    image: BRAND_IMAGES.alitasBbq,
    imageAlt: 'Tabla de alitas variadas para compartir con dos salsas',
    imageClassName: 'object-[64%_58%] scale-[1.12]',
  },

  // COMBOS
  {
    id: 'combo-familiar',
    name: 'Combo familiar',
    category: 'combos',
    categoryLabel: 'Combos',
    description: '1 pollo entero a la brasa, montaña de papas fritas crocantes, coleslaw fresco, 4 salsas de la casa y gaseosa de 2 L.',
    price: 129,
    originalPrice: 152,
    tag: 'Promoción',
    featured: true,
    servings: '4 personas',
    image: BRAND_IMAGES.comboFamiliar,
    imageAlt: 'Combo familiar con pollo a la brasa, papas fritas abundantes, ensalada coleslaw y salsas',
    imageClassName: 'object-center',
  },
  {
    id: 'combo-dupla-brasa',
    name: 'Combo dupla urbana',
    category: 'combos',
    categoryLabel: 'Combos',
    description: '2 hamburguesas especiales, 6 alitas BBQ para picar, porción grande de papas sazonadas y 2 bebidas.',
    price: 118,
    originalPrice: 138,
    tag: 'Ahorra Bs 20',
    servings: '2 personas',
    image: BRAND_IMAGES.comboFamiliar,
    imageAlt: 'Combo para dos personas con hamburguesas, alitas y papas',
    imageClassName: 'object-[30%_50%] scale-[1.15]',
  },
  {
    id: 'combo-parrilla-grupo',
    name: 'Banquete Brasa House',
    category: 'combos',
    categoryLabel: 'Combos',
    description: '1 pollo entero, 12 alitas BBQ, doble porción de papas fritas, ensalada de la casa, arroz chaufa y 2 gaseosas de 2 L.',
    price: 198,
    originalPrice: 235,
    servings: '6 personas',
    image: BRAND_IMAGES.comboFamiliar,
    imageAlt: 'Banquete grande para grupo con pollo a la brasa, papas y guarniciones',
    imageClassName: 'object-[70%_44%] scale-[1.14]',
  },

  // COMPLEMENTOS
  {
    id: 'papas-fritas',
    name: 'Papas fritas',
    category: 'complementos',
    categoryLabel: 'Complementos',
    description: 'Corte grueso con doble fritura, paprika ahumada, sal en escamas y hierbas frescas recién picadas.',
    price: 22,
    tag: 'Imperdible',
    featured: true,
    servings: 'Porción grande',
    image: BRAND_IMAGES.comboFamiliar,
    imageAlt: 'Papas fritas doradas y crujientes con paprika y hierbas frescas',
    imageClassName: 'object-[92%_62%] scale-[1.85]',
  },
  {
    id: 'ensalada-coleslaw',
    name: 'Coleslaw artesanal',
    category: 'complementos',
    categoryLabel: 'Complementos',
    description: 'Repollo morado y blanco, zanahoria rallada fina y aderezo cremoso de manzana verde y cebollín.',
    price: 16,
    servings: 'Acompañamiento',
    isTextCard: true,
    accentNote: 'Fresco · Hecho hoy',
  },
  {
    id: 'yuca-crocante',
    name: 'Yuca braseada crocante',
    category: 'complementos',
    categoryLabel: 'Complementos',
    description: 'Bastones dorados de yuca tierna con sal gruesa de mar y salsa de ají verde ahumado.',
    price: 20,
    servings: 'Para picar',
    isTextCard: true,
    accentNote: 'Sin gluten',
  },
  {
    id: 'trio-salsas',
    name: 'Trío de salsas de la casa',
    category: 'complementos',
    categoryLabel: 'Complementos',
    description: 'Ají de la brasa, mayo ahumada de ajo rostizado y reducción BBQ oscura de tamarindo.',
    price: 12,
    servings: '3 potes de 60 ml',
    isTextCard: true,
    accentNote: 'Receta propia',
  },

  // BEBIDAS
  {
    id: 'limonada-maracuya',
    name: 'Limonada con maracuyá',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Exprimida al instante con pulpa fresca de maracuyá, menta triturada y hielo abundante.',
    price: 18,
    servings: '500 ml',
    isTextCard: true,
    accentNote: 'Natural · Bien fría',
  },
  {
    id: 'te-helado-durazno',
    name: 'Té negro helado de durazno',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Infusión artesanal de té negro frío con almíbar ligero de durazno y rodaja de limón asado.',
    price: 16,
    servings: '500 ml',
    isTextCard: true,
    accentNote: 'Refrescante',
  },
  {
    id: 'gaseosa-2l',
    name: 'Gaseosa familiar',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Elige cola clásica, sin azúcar, lima-limón o naranja servida a temperatura de hielo.',
    price: 20,
    servings: 'Botella 2 L',
    isTextCard: true,
    accentNote: 'Ideal para combos',
  },
  {
    id: 'cerveza-artesanal',
    name: 'Cerveza ámbar de la casa',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Notas tostadas de malta caramelo con amargor suave pensado para maridar con carnes a la brasa.',
    price: 26,
    servings: 'Botella 330 ml',
    isTextCard: true,
    accentNote: 'Solo +18',
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = MENU_PRODUCTS.filter((item) => item.featured);

export const PROMOTIONS: PromotionItem[] = [
  {
    id: 'promo-familiar',
    eyebrow: 'Todos los días',
    title: 'Combo Familiar Brasa',
    description: '1 pollo entero a la brasa, papas fritas familiares, coleslaw cremoso, 4 salsas artesanales y gaseosa de 2 L.',
    price: 129,
    originalPrice: 152,
    savingsLabel: 'Ahorras Bs 23',
    schedule: 'Disponible en salón, recojo y delivery',
    image: BRAND_IMAGES.comboFamiliar,
    imageAlt: 'Combo Familiar Brasa con pollo entero y papas fritas',
    productToAdd: MENU_PRODUCTS.find((p) => p.id === 'combo-familiar')!,
  },
  {
    id: 'promo-martes-alitas',
    eyebrow: 'Martes de brasa',
    title: 'Martes de Alitas',
    description: '20 alitas BBQ o miel picante al precio de 12. Incluye doble dip ranch y papas medianas crocantes.',
    price: 58,
    originalPrice: 88,
    savingsLabel: 'Ahorras Bs 30',
    schedule: 'Válido todos los martes desde las 12:00',
    image: BRAND_IMAGES.alitasBbq,
    imageAlt: 'Alitas BBQ glaseadas de la promoción de martes',
    productToAdd: {
      id: 'promo-martes-alitas-item',
      name: 'Promo Martes de Alitas (20 pzas)',
      category: 'alitas',
      categoryLabel: 'Promoción',
      description: '20 alitas glaseadas en BBQ o miel picante con papas medianas y doble dip ranch.',
      price: 58,
      originalPrice: 88,
      servings: '20 piezas + papas',
      image: BRAND_IMAGES.alitasBbq,
      imageAlt: 'Promo Martes de Alitas',
    },
  },
  {
    id: 'promo-finde',
    eyebrow: 'Especial de fin de semana',
    title: 'Noche de Brasa & Burger',
    description: 'Medio pollo al carbón + hamburguesa especial doble + papas grandes + 2 limonadas de maracuyá bien heladas.',
    price: 112,
    originalPrice: 144,
    savingsLabel: 'Ahorras Bs 32',
    schedule: 'Viernes, sábado y domingo · 18:00 a 23:30',
    image: BRAND_IMAGES.hamburguesa,
    imageAlt: 'Hamburguesa doble especial de la promoción de fin de semana',
    productToAdd: {
      id: 'promo-finde-item',
      name: 'Promo Noche de Brasa & Burger',
      category: 'combos',
      categoryLabel: 'Promoción',
      description: 'Medio pollo a la brasa, hamburguesa especial, papas grandes y 2 limonadas de maracuyá.',
      price: 112,
      originalPrice: 144,
      servings: 'Para 2 personas',
      image: BRAND_IMAGES.hamburguesa,
      imageAlt: 'Promo Noche de Brasa & Burger',
    },
  },
];

export function formatBs(amount: number): string {
  return `Bs ${amount}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
