import { Clock, MapPin, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import EstadoApertura from "../components/EstadoApertura";
import Mapa from "../components/Mapa";
import { AccionesContacto } from "../components/BotonReserva";
import { IconoWhatsApp, WHATSAPP } from "../components/reserva";

const horario = [
  { dias: "Miércoles a domingo", horas: "13:00 – 16:00", cerrado: false },
  { dias: "Viernes y sábado, noche", horas: "20:30 – 23:30", cerrado: false },
  { dias: "Lunes y martes", horas: "Cerrado", cerrado: true },
];



export default function Contact() {
  return (
    <>
      {/* Schema.org JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "El Racó de Huelva",
            description:
              "Restaurante de mariscos frescos importados de Huelva en Mollet del Vallès, Barcelona. Reservas por teléfono.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Carrer de Roger de Llúria, 7",
              addressLocality: "Mollet del Vallès",
              addressRegion: "Barcelona",
              postalCode: "08100",
              addressCountry: "ES",
            },
            telephone: "+34658890607",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "Reservations",
              telephone: "+34658890607",
              availableLanguage: ["es", "ca"],
            },
            priceRange: "$$$",
            servesCuisine: ["Seafood", "Spanish"],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: "13:00",
                closes: "16:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Friday", "Saturday"],
                opens: "20:30",
                closes: "23:30",
              },
            ],
          }),
        }}
      />

      <section
        id="contacto"
        className="bg-marino-oscuro px-5 py-24 sm:px-6 sm:py-32 lg:px-28"
        aria-label="Contacto y reservas - El Racó de Huelva"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">

            <Reveal>
              <h2 className="text-[clamp(2.25rem,5.5vw,3.875rem)] leading-[1.1] text-arena-clara">
                Contacto
              </h2>
            </Reveal>

            <Reveal delay={90} className="mt-6">
              <p className="mx-auto max-w-[35rem] text-guia leading-[1.75] text-crema/80 text-pretty">
                Reservamos por teléfono, persona a persona. Llámanos y te buscamos la
                mejor mesa.
              </p>
            </Reveal>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-7 lg:grid-cols-2">
            <div className="flex flex-col gap-11">
              <Reveal
                as="article"
                delay={300}
                className="border-t border-arena/30 pt-9"
              >
                <span className="flex items-center gap-3">
                  <Phone size={17} className="text-arena" aria-hidden="true" />
                  <span className="text-micro font-semibold tracking-[0.2em] text-arena uppercase">
                    Reservas
                  </span>
                </span>
                <a
                  href="tel:+34658890607"
                  className="mt-5 inline-flex min-h-11 items-center font-display text-[clamp(2rem,5vw,2.875rem)] leading-[1.1] text-arena-clara tabular-nums transition-colors duration-[240ms] hover:text-white"
                >
                  658 89 06 07
                </a>
                <p className="mt-4 text-nota leading-[1.7] text-crema/70">
                  Atendemos de miércoles a domingo en horario de servicio. Para grupos de
                  más de ocho personas, llámanos con antelación.
                </p>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex h-12 w-fit items-center gap-2.5 border border-arena/45 px-5 text-cuerpo font-medium text-arena transition-[border-color,color] duration-200 hover:border-arena hover:text-arena-clara"
                >
                  <IconoWhatsApp />
                  Escribir por WhatsApp
                </a>
              </Reveal>

              <Reveal
                as="article"
                delay={380}
                className="border-t border-arena/30 pt-9"
              >
                <span className="flex items-center gap-3">
                  <MapPin size={17} className="text-arena" aria-hidden="true" />
                  <span className="text-micro font-semibold tracking-[0.2em] text-arena uppercase">
                    Dónde estamos
                  </span>
                </span>
                <address className="mt-4 font-display text-plato leading-[1.55] text-arena-clara not-italic">
                  Carrer Roger de Llúria, 7
                  <br />
                  08100 Mollet del Vallès, Barcelona
                </address>
              </Reveal>

              <Reveal
                as="article"
                delay={460}
                className="border-t border-arena/30 pt-9"
              >
                <span className="flex items-center gap-3">
                  <Clock size={17} className="text-arena" aria-hidden="true" />
                  <span className="text-micro font-semibold tracking-[0.2em] text-arena uppercase">
                    Horario
                  </span>
                </span>
                <EstadoApertura className="mt-5 text-cuerpo text-arena-clara" />
                <dl className="mt-4 flex flex-col">
                  {horario.map((fila, index) => (
                    <div
                      key={fila.dias}
                      className={`flex items-baseline justify-between gap-5 py-4 ${
                        index < horario.length - 1 ? "border-b border-arena/18" : ""
                      }`}
                    >
                      <dt className="text-cuerpo text-crema/85">{fila.dias}</dt>
                      <dd
                        className={`font-display text-guia ${
                          fila.cerrado ? "text-coral-claro" : "text-arena-clara"
                        }`}
                      >
                        {fila.horas}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <Reveal delay={340} className="min-h-125 lg:min-h-full">
              <Mapa />
            </Reveal>
          </div>

          <Reveal delay={620} className="mt-20">
            <AccionesContacto />
          </Reveal>
        </div>
      </section>
    </>
  );
}
