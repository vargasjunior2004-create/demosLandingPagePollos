import { Flame } from 'lucide-react';
import { BRAND_IMAGES } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

const CRAFT_PILLARS = [
  {
    number: '01',
    title: 'Brasa viva de carbón vegetal',
    text: 'Encendemos la parrilla dos horas antes de abrir para lograr un calor parejo que sella los jugos y deja ese perfume ahumado inconfundible.',
  },
  {
    number: '02',
    title: 'Marinado lento de 24 horas',
    text: 'Cada pollo reposa en nuestra mezcla secreta de ají rojo suave, comino tostado, romero fresco, ajo y cerveza negra artesanal.',
  },
  {
    number: '03',
    title: 'Salsas hechas cada mañana',
    text: 'Desde el ají de la casa hasta la mayo de ajo rostizado y la BBQ de tamarindo: todo se prepara fresco antes del primer pedido.',
  },
];

const EXPERIENCE_STATS = [
  {
    value: '24',
    unit: 'h',
    text: 'De marinado natural en cada pollo antes de tocar las brasas.',
  },
  {
    value: '35',
    unit: 'min',
    text: 'Tiempo promedio de entrega caliente dentro de nuestro radio de reparto.',
  },
  {
    value: '100',
    unit: '%',
    text: 'Carbón vegetal seleccionado para un ahumado limpio y aroma real.',
  },
];

export function Experience() {
  return (
    <section
      id="nosotros"
      aria-labelledby="experience-heading"
      className="bg-[#F7F1E7] py-20 text-[#1B1512] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial image */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#161311] sm:aspect-[16/10] lg:aspect-[5/6]">
              <FoodImage
                src={BRAND_IMAGES.parrilla}
                alt="Chef de Brasa House pincelando pollos sobre brasas encendidas dentro del restaurante"
                fallbackTitle="Cocina a la vista"
                className="object-[64%_50%] lg:object-[66%_50%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0C0B]/75 via-transparent to-transparent"
              />

              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-[#0E0C0B]/78 p-4 text-[#F7F1E7] backdrop-blur-md sm:right-auto sm:max-w-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF5A1F] text-[#1B1512]">
                  <Flame className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-tight">Cocina abierta a las brasas</p>
                  <p className="mt-0.5 text-xs text-[#F7F1E7]/62">
                    Salón climatizado y patio exterior
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Narrative + pillars */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[13px] font-bold text-[#C23A0A]">La casa del fuego</p>
              <h2
                id="experience-heading"
                className="mt-2.5 max-w-xl font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] text-[#1B1512] text-balance"
              >
                Más que comida, una experiencia
              </h2>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#62564C]">
                En Brasa House celebramos el encuentro alrededor de la mesa.
                Combinamos el ritual del pollo a la brasa con hamburguesas contemporáneas,
                música cálida y una cocina abierta donde ves nacer cada plato frente al fuego.
              </p>
            </Reveal>

            <div className="mt-8 divide-y divide-[#1B1512]/10 border-y border-[#1B1512]/10">
              {CRAFT_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.number} delayMs={80 + idx * 60}>
                  <div className="grid grid-cols-[2.6rem_1fr] gap-4 py-5 sm:grid-cols-[3.2rem_1fr] sm:gap-5">
                    <span className="font-display text-[1.5rem] leading-none text-[#C23A0A] tabular-nums">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-[16.5px] font-bold text-[#1B1512]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#62564C]">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <Reveal delayMs={100} className="mt-12 lg:mt-16">
          <div className="grid grid-cols-1 gap-8 rounded-3xl bg-[#1B1512] px-6 py-8 text-[#F7F1E7] sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#F7F1E7]/10 sm:px-10">
            {EXPERIENCE_STATS.map((stat) => (
              <div key={stat.unit} className="sm:px-8 sm:first:pl-0 sm:last:pr-0">
                <p className="font-display text-[clamp(2.5rem,4vw,3.25rem)] leading-none text-[#F7F1E7] tabular-nums">
                  {stat.value}
                  <span className="text-[#FF5A1F]"> {stat.unit}</span>
                </p>
                <p className="mt-3 max-w-[19rem] text-sm leading-relaxed text-[#F7F1E7]/62">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
