import { BRAND_IMAGES } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Brasa viva de carbón vegetal',
    text: 'Encendemos la parrilla dos horas antes de abrir para lograr un calor parejo que sella los jugos y deja ese perfume ahumado inconfundible.',
  },
  {
    number: '02.',
    title: 'Marinado lento de 24 horas',
    text: 'Cada pollo reposa en nuestra mezcla secreta de ají rojo suave, comino tostado, romero fresco, ajo y cerveza negra artesanal.',
  },
  {
    number: '03.',
    title: 'Salsas hechas cada mañana',
    text: 'Desde el ají de la casa hasta la mayo de ajo rostizado y la BBQ de tamarindo: todo se prepara fresco antes del primer pedido.',
  },
];

export function Experience() {
  return (
    <section
      id="nosotros"
      aria-labelledby="experience-heading"
      className="bg-[#0E0E10] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-sm bg-[#161619]">
              <FoodImage
                src={BRAND_IMAGES.parrilla}
                alt="Chef de Brasa House pincelando pollos sobre brasas encendidas dentro del restaurante"
                fallbackTitle="Cocina a la vista"
                className="lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E10]/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-xs font-medium text-[#F6F1EA]/85">
                Cocina abierta a las brasas · Salón climatizado y patio exterior
              </p>
            </div>
          </Reveal>

          {/* Right Editorial Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal delayMs={60}>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FF5714]">
                La casa del fuego
              </p>
              <h2
                id="experience-heading"
                className="mt-2 font-display text-[clamp(2.4rem,4.8vw,3.85rem)] leading-[0.95] font-extrabold text-[#F6F1EA] text-balance"
              >
                Más que comida, una experiencia
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F6F1EA]/76">
                En Brasa House celebramos el encuentro alrededor de la mesa.
                Combinamos el ritual del pollo a la brasa con hamburguesas contemporáneas,
                música cálida y una cocina abierta donde ves nacer cada plato frente al fuego.
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-[#F6F1EA]/12 border-y border-[#F6F1EA]/12">
              {CRAFT_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.number} delayMs={100 + idx * 60}>
                  <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                    <span className="font-display text-xl font-bold text-[#FF5714] sm:col-span-1">
                      {pillar.number}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="text-base font-semibold text-[#F6F1EA]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#F6F1EA]/68">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Supporting Editorial Visual Strip */}
        <Reveal delayMs={120} className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="border-t border-[#F6F1EA]/15 pt-5">
            <p className="font-display text-4xl font-extrabold text-[#F6F1EA] tabular-nums">
              24 h
            </p>
            <p className="mt-1 text-sm text-[#F6F1EA]/68">
              De marinado natural en cada pollo antes de tocar las brasas.
            </p>
          </div>
          <div className="border-t border-[#F6F1EA]/15 pt-5">
            <p className="font-display text-4xl font-extrabold text-[#F6F1EA] tabular-nums">
              35 min
            </p>
            <p className="mt-1 text-sm text-[#F6F1EA]/68">
              Tiempo promedio de entrega caliente dentro de nuestro radio de reparto.
            </p>
          </div>
          <div className="border-t border-[#F6F1EA]/15 pt-5">
            <p className="font-display text-4xl font-extrabold text-[#F6F1EA] tabular-nums">
              100%
            </p>
            <p className="mt-1 text-sm text-[#F6F1EA]/68">
              Carbón vegetal seleccionado para un ahumado limpio y aroma real.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
