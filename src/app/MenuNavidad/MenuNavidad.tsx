import Reveal from "../components/Reveal";
import { IconoWhatsApp, TELEFONO, TELEFONO_HREF, WHATSAPP_NAVIDAD } from "../components/reserva";

// Menú cerrado de Navidad y San Esteban 2026, tal como sale en el cartel
// impreso (public/menu-navidad-2026.jpg). Cuando pasen las fiestas, quitar
// la sección de page.tsx y el enlace de la cabecera y el pie.

type Bloque = { titulo: string; nota?: string; platos: string[]; elegir?: boolean };

const bloques: Bloque[] = [
  {
    titulo: "Para compartir",
    platos: [
      "Gamba blanca cocida D.O. Isla Cristina",
      "Mejillones thai",
      "Croquetas de secreto ibérico con miel de caña",
      "Papas de Sanlúcar",
      "Pan de coca con tomate",
    ],
  },
  {
    titulo: "Principal a elegir",
    nota: "Se elige con 72 horas de antelación",
    elegir: true,
    platos: [
      "Donut de estofado de toro cocinado a baja temperatura con falso capuchino",
      "Brownie de buey, con bizcocho al vino y carne de buey, napado con salsa de Oporto",
      "Suprema de bacalao a la miel con espinacas crujientes",
      "Arroz caldoso de bogavante y marisco",
    ],
  },
  {
    titulo: "Postre",
    platos: ["Cheesecake de turrón o sorbete de limón"],
  },
  {
    titulo: "Bebida",
    platos: [
      "Agua mineral",
      "Vino blanco Tapas Gastón Verdejo",
      "Vino tinto Zuazo Gastón Crianza D.O. Rioja",
      "Una botella cada cuatro personas",
      "Surtido navideño",
    ],
  },
];

export default function MenuNavidad() {
  return (
    <section
      id="navidad"
      // Azul entre la galería y la carta, que son claras: las secciones
      // alternan blanco / azul.
      className="bg-marino-oscuro px-5 py-24 sm:px-6 sm:py-32 lg:px-28"
      aria-label="Menú de Navidad y San Esteban 2026 - El Racó de Huelva"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="text-micro font-semibold tracking-[0.2em] text-arena uppercase">
              25 y 26 de diciembre
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-5 text-[clamp(2.25rem,5.5vw,3.875rem)] leading-[1.1] text-arena-clara text-balance">
              Menú de Navidad y San Esteban
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-6">
            <p className="mx-auto max-w-[36rem] text-guia leading-[1.75] text-crema/80 text-pretty">
              Un menú cerrado para el día de Navidad y el de San Esteban: entrantes para
              compartir, un principal a elegir, postre y bebida.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 gap-x-19 md:columns-2">
          {bloques.map((bloque, index) => (
            <Reveal
              key={bloque.titulo}
              delay={Math.min(index * 70, 280)}
              className="mb-12 break-inside-avoid"
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 border-b border-arena/25 pb-4">
                <h3 className="text-mini font-semibold tracking-[0.2em] text-coral-claro uppercase font-sans whitespace-nowrap">
                  {bloque.titulo}
                </h3>
                {bloque.nota && (
                  <span className="text-nota text-crema/60">{bloque.nota}</span>
                )}
              </div>
              <ul>
                {bloque.platos.map((plato, i) => (
                  <li
                    key={plato}
                    className="border-b border-arena/15 py-4 text-precio leading-[1.4] text-arena-clara font-display text-pretty"
                  >
                    {bloque.elegir && (
                      <span className="sr-only">{i === 0 ? "Opción: " : "O bien: "}</span>
                    )}
                    {plato}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-7">
          <div className="flex flex-col gap-6 border-y border-arena/35 py-8 sm:flex-row sm:items-center sm:gap-10">
            <div className="flex flex-none flex-col gap-1">
              <span className="text-micro font-semibold tracking-[0.2em] text-arena uppercase">
                Por persona
              </span>
              <span className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none text-arena-clara tabular-nums">
                59,95 €
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              <p className="max-w-[44rem] text-cuerpo leading-[1.7] text-crema/85">
                Para reservar hay que dejar una señal de 20 € por persona. El principal se
                elige al reservar, con al menos 72 horas de antelación.
              </p>
              <p className="max-w-[44rem] text-nota leading-[1.7] text-crema/65">
                Si tienes alguna alergia o intolerancia, avísanos al hacer la reserva.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <Reveal delay={80} className="w-full sm:w-auto">
            {/* El mensaje ya lleva los datos que hacen falta para reservar:
                así nadie tiene que acordarse de ellos al escribir. */}
            <a
              href={WHATSAPP_NAVIDAD}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-full items-center justify-center gap-3 bg-coral px-10 text-cuerpo font-medium text-white transition-[background-color,transform] duration-200 hover:bg-coral-fuerte active:scale-[0.975] sm:w-auto"
            >
              <IconoWhatsApp />
              Reservar por WhatsApp
            </a>
          </Reveal>
          <Reveal delay={140} className="w-full sm:w-auto">
            <a
              href={TELEFONO_HREF}
              aria-label="Llamar a El Racó de Huelva para reservar el menú de Navidad"
              className="flex h-14 w-full items-center justify-center border border-arena/50 px-10 text-cuerpo font-medium text-arena-clara tabular-nums transition-[border-color,transform] duration-200 hover:border-arena active:scale-[0.975] sm:w-auto"
            >
              Llamar al {TELEFONO}
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-8 flex justify-center">
          <a
            href="/menu-navidad-2026.jpg"
            download="Menu-Navidad-El-Raco-de-Huelva-2026.jpg"
            className="border-b border-arena/40 pb-1 text-nota text-crema/80 transition-colors duration-200 hover:border-arena hover:text-arena-clara"
          >
            Descargar el cartel del menú
          </a>
        </Reveal>
      </div>
    </section>
  );
}
