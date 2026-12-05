import Image from "next/image";
import Reveal from "../components/Reveal";
import VideoBucle from "../components/VideoBucle";
import sala from "../../../public/casa/sala.jpg";
import mesa from "../../../public/casa/mesa.jpg";
import barco from "../../../public/casa/barco.jpg";
import letrero from "../../../public/video/letrero.jpg";

// Pedro no es el dueño, aunque las reseñas lo llamen así: es quien está
// siempre en sala, y se presenta como maître.

const detalles = [
  {
    imagen: mesa,
    alt: "Montaje de mesa con servilleta de anclas y plato pintado con sardinas",
  },
  {
    imagen: barco,
    alt: "Barco de vela blanco, de artesanía, en una hornacina iluminada de azul",
  },
];

/** `oscura`: azul entre dos secciones claras, crema entre dos azules. */
export default function LaCasa({ oscura = true }: { oscura?: boolean }) {
  return (
    <section
      id="la-casa"
      className={`${oscura ? "tono-oscuro" : "tono-claro"} bg-(--tono-fondo) px-5 py-24 sm:px-6 sm:py-32 lg:px-28`}
      // Azul entre la carta y las opiniones, que son claras: las secciones
      // alternan blanco / azul. Las reseñas que vienen justo después
      // nombran a Pedro y a Angie.
      aria-label="La casa - Quién está detrás de El Racó de Huelva"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
        {/* El retrato manda: es la única cara de la web, y lo que más
            confianza da antes de llamar a reservar. */}
        <Reveal as="article" variant="reveal-frame" className="lg:col-span-5">
          <figure>
            <div className="shot relative aspect-[4/5] overflow-hidden bg-(--tono-marco)">
              <Image
                src={sala}
                alt={`Pedro, maître de El Racó de Huelva, en la sala, sonriendo con dos platos en las manos`}
                fill
                placeholder="blur"
                className="object-cover object-[50%_30%]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                quality={85}
              />
            </div>
            <figcaption className="pie mt-5 text-micro font-semibold tracking-[0.2em] text-(--tono-etiqueta) uppercase">
              Pedro, maître de sala
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <span className="text-micro font-semibold tracking-[0.2em] text-(--tono-etiqueta) uppercase">
              La casa
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-5 text-[clamp(2.25rem,5.5vw,3.875rem)] leading-[1.05] text-(--tono-titulo)">
              Quién te recibe
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-7 max-w-[36rem] text-guia leading-[1.75] text-(--tono-texto) text-pretty">
              En sala está siempre Pedro, nuestro maître, y en cocina, Ángeles. Él te
              recibe y te aconseja; ella firma cada plato de la carta.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
            {detalles.map((detalle, index) => (
              <Reveal
                key={detalle.alt}
                variant="reveal-frame"
                delay={240 + index * 90}
              >
                <div className="shot relative aspect-[4/5] overflow-hidden bg-(--tono-marco)">
                  <Image
                    src={detalle.imagen}
                    alt={detalle.alt}
                    fill
                    placeholder="blur"
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 18vw"
                  />
                </div>
              </Reveal>
            ))}
            <Reveal variant="reveal-frame" delay={420}>
              <div className="shot relative aspect-[4/5] overflow-hidden bg-(--tono-marco)">
                <Image
                  src={letrero}
                  alt=""
                  fill
                  placeholder="blur"
                  className="object-cover"
                  sizes="(max-width: 1024px) 33vw, 18vw"
                />
                <VideoBucle
                  src="/video/letrero.mp4"
                  label="Letrero de alambre con el nombre El Racó de Huelva sobre una red de pesca"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
