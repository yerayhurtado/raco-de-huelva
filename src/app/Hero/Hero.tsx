import Image from "next/image";
import heroBg from "../../../public/HeroBg.jpg";
import { ArrowRight, Star } from "lucide-react";
import EstadoApertura from "../components/EstadoApertura";
import AvisoNavidad from "../components/AvisoNavidad";
import { BotonReservaHero } from "../components/BotonReserva";

export default function Hero({ navidad = true }: { navidad?: boolean }) {
  return (
    <>
      {/* JSON-LD Schema para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "El Racó de Huelva",
            description:
              "Restaurante de mariscos frescos importados de Huelva en Mollet del Vallès, Barcelona",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Carrer de Roger de Llúria, 7",
              addressLocality: "Mollet del Vallès",
              addressRegion: "Barcelona",
              postalCode: "08100",
              addressCountry: "ES",
            },
            telephone: "+34658890607",
            priceRange: "$$$",
            servesCuisine: ["Seafood", "Spanish"],
            // Horario alineado con Contacto y el pie. La version anterior
            // declaraba martes abierto y contradecia al resto de la web.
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
        id="hero"
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-marino-oscuro pt-28 pb-24 text-white sm:pt-32"
        aria-label="Bienvenida a El Racó de Huelva - Mariscos frescos de Huelva en Mollet del Vallès, Barcelona"
      >
        <Image
          src={heroBg}
          alt="Mariscos frescos premium de Huelva en El Racó de Huelva, restaurante en Mollet del Vallès"
          fill
          className="hero-settle z-0 object-cover object-[28%_50%] sm:object-[38%_50%]"
          placeholder="blur"
          priority
          quality={85}
          sizes="100vw"
        />
        <div className="absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(13,46,61,0.8)_0%,rgba(15,63,92,0.5)_42%,rgba(13,46,61,0.88)_100%)]" />

        <div className="hero-out relative z-10 w-full max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            {/* De temporada: desaparece sola después del 26/12. */}
            {navidad && (
              <div className="hero-in mb-8" style={{ "--d": "40ms" } as React.CSSProperties}>
                <AvisoNavidad />
              </div>
            )}
            {/* El nombre sigue dentro del h1 para buscadores y lectores de
                pantalla, pero no se ve: la cabecera ya lo enseña al lado. */}
            <h1
              className="hero-in flex flex-col items-center"
              style={{ "--d": "80ms" } as React.CSSProperties}
            >
              <span className="sr-only">El Racó de Huelva: </span>
              <span className="block max-w-[72rem] text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.08] text-arena-clara text-pretty">
                Sabores del mar de Huelva
                <span className="hidden sm:inline">
                  <br />
                </span>
                <span className="sm:hidden"> </span>
                en tu mesa
              </span>
            </h1>

            <p
              className="hero-in mx-auto mt-8 max-w-[38rem] text-guia leading-[1.75] text-crema/85 text-pretty sm:mt-8"
              style={{ "--d": "200ms" } as React.CSSProperties}
            >
              Marisco fresco traído directamente desde Huelva y Sanlúcar, tratado con
              cocina de producto y servicio de sala en el centro de Mollet del Vallès.
            </p>

            <div
              className="hero-in mt-10 flex w-full flex-col items-center gap-4 sm:mt-11 sm:w-auto sm:flex-row sm:gap-8"
              style={{ "--d": "320ms" } as React.CSSProperties}
            >
              <BotonReservaHero />
              <a
                href="#carta"
                aria-label="Ver la carta completa"
                className="group flex h-14 w-full items-center justify-center gap-2.5 border border-arena/45 px-8 text-cuerpo text-arena transition-colors duration-200 hover:border-arena sm:w-auto sm:border-x-0 sm:border-t-0 sm:border-b sm:px-1"
              >
                Ver la carta
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 ease-[var(--ease-suave)] group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div
              className="hero-in mt-11 flex flex-col items-center gap-3 text-nota text-crema/80 sm:mt-13 sm:flex-row sm:gap-5"
              style={{ "--d": "440ms" } as React.CSSProperties}
            >
              <span className="flex items-center gap-2">
                <Star size={14} className="fill-arena text-arena" aria-hidden="true" />
                <span className="tabular-nums">4,6 en Google</span>
              </span>
              <span className="hidden h-[3px] w-[3px] rounded-full bg-arena/60 sm:block" />
              <span>Carrer Roger de Llúria, 7</span>
              <span className="hidden h-[3px] w-[3px] rounded-full bg-arena/60 sm:block" />
              <EstadoApertura />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
