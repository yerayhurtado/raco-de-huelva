import Image, { type StaticImageData } from "next/image";
import Reveal from "../components/Reveal";
import VideoBucle from "../components/VideoBucle";
import plato1 from "../../../public/Plato1IA.jpeg";
import langostinosPapas from "../../../public/platos/langostinos-papas.jpg";
import carneSalsa from "../../../public/platos/carne-salsa.jpg";
import bacalao from "../../../public/video/bacalao.jpg";
import cheesecake from "../../../public/Plato18.jpeg";
import tiramisu from "../../../public/platos/tiramisu.jpg";

type Plato = {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: StaticImageData;
  imagenAlt: string;
  categoria: string;
  /**
   * Corrección de color de las fotos retocadas con IA, medida foto a foto
   * hacia luz 196 y saturación 0,14. Las fotos de la sesión de la
   * fotógrafa ya vienen con el color bien y no llevan ajuste.
   */
  ajuste?: string;
  /**
   * Punto de la foto que queda en el centro del marco vertical. Hace falta
   * en las fotos apaisadas, que el marco 4:5 recorta mucho por los lados.
   */
  encuadre?: string;
  /** Proporción del marco. Por defecto vertical, como la sesión de fotos. */
  formato?: string;
  /** Clip mudo que sustituye a la foto mientras la tarjeta está en pantalla. */
  video?: { src: string; label: string };
  desplace: string;
};

const platos: Plato[] = [
  {
    id: 1,
    nombre: "Vieira a la plancha",
    descripcion:
      "Vieira fresca, cuidadosamente a la plancha, servida con crema de berenjena ahumada y delicado caviar de aceite que realza su sabor.",
    imagen: plato1,
    imagenAlt:
      "Vieira a la plancha sobre crema de berenjena ahumada, con puntos de caviar de aceite",
    categoria: "Mariscos",
    ajuste: "brightness(1.000) saturate(0.977)",
    desplace: "",
  },
  {
    id: 2,
    nombre: "Papas de Sanlúcar",
    descripcion:
      "Patata panadera con un toque de alioli y salteado de langostinos al ajillo con pimentón de la Vera dulce.",
    imagen: langostinosPapas,
    imagenAlt:
      "Langostinos al ajillo con pimentón de la Vera y alioli sobre patata panadera",
    categoria: "Para compartir",
    desplace: "sm:mt-28",
  },
  {
    id: 3,
    nombre: "Brownie de buey",
    descripcion:
      "Bizcocho al vino con carne de buey cocinada a baja temperatura y salsa de Oporto.",
    imagen: carneSalsa,
    imagenAlt:
      "Brownie de buey napado en salsa de Oporto, con cebolla crujiente y brotes, en plato de cerámica azul",
    categoria: "Carnes",
    desplace: "",
  },
  {
    id: 4,
    nombre: "Bacalao a la miel",
    descripcion:
      "Dados de bacalao en tempura de miel: dorados por fuera y, al cortarlos, en lascas jugosas por dentro.",
    imagen: bacalao,
    imagenAlt: "Dados de bacalao en tempura de miel sobre un trazo de salsa oscura",
    categoria: "Pescados",
    video: {
      src: "/video/bacalao.mp4",
      label: "Corte de un dado de bacalao a la miel: la tempura cruje y el bacalao se abre en lascas",
    },
    desplace: "sm:mt-28",
  },
  {
    id: 5,
    nombre: "Cheesecake casera",
    descripcion:
      "Tarta de queso y chocolate hecha en casa, cremosa por dentro, servida con un bombón de chocolate y un velo de cacao.",
    imagen: cheesecake,
    imagenAlt:
      "Porción de cheesecake de chocolate junto a un bombón, sobre plato blanco espolvoreado de cacao",
    // Foto apaisada (1600×720): en el marco vertical solo cabía el bombón.
    formato: "aspect-[4/3]",
    encuadre: "42% 50%",
    categoria: "Postres",
    desplace: "",
  },
  {
    id: 6,
    nombre: "Tiramisú casero",
    descripcion:
      "Hecho en casa y servido en vaso: capas de crema de mascarpone y bizcocho, terminado con cacao en polvo.",
    imagen: tiramisu,
    imagenAlt: "Dos vasos de tiramisú casero cubiertos de cacao en polvo",
    categoria: "Postres",
    desplace: "sm:mt-28",
  },
];

export default function Gallery() {
  return (
    <>
      {/* Schema.org JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Galería de platos - El Racó de Huelva",
            description:
              "Selección de platos gourmet con mariscos frescos de Huelva",
            itemListElement: platos.map((plato, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: plato.nombre,
              description: plato.descripcion,
              image: plato.imagen.src,
              url: `#galeria-${plato.id}`,
            })),
          }),
        }}
      />

      <section
        id="galeria"
        className="bg-crema px-5 py-24 sm:px-6 sm:py-32 lg:px-24"
        aria-label="Galería de platos gourmet con mariscos de Huelva"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <Reveal>
              <h2 className="text-[clamp(2.25rem,5.5vw,3.875rem)] leading-[1.05] text-marino">
                Galería
                <br />
                de platos
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <p className="max-w-[27rem] text-guia leading-[1.75] text-tinta text-pretty lg:text-right">
                Una selección de lo que sale cada día de nuestra cocina, elaborada con
                producto fresco de Huelva y Sanlúcar. Pregunta por la sugerencia del día.
              </p>
            </Reveal>
          </div>

          {/* Dos columnas, no tres: seis fotos grandes valen más que seis
              pequeñas. Formato vertical porque la sesión de la fotógrafa
              es toda vertical: así no se recortan los platos. */}
          <div className="mt-16 grid grid-cols-1 items-start gap-x-12 gap-y-16 sm:mt-24 sm:grid-cols-2 sm:gap-y-24">
            {platos.map((plato, index) => (
              <Reveal
                key={plato.id}
                as="article"
                variant="reveal-frame"
                delay={index * 90}
                className={`group flex flex-col ${plato.desplace}`}
              >
                <div
                  id={`galeria-${plato.id}`}
                  className={`shot relative ${plato.formato ?? "aspect-[4/5]"} overflow-hidden bg-[#e4dcd1]`}
                >
                  <div className="parallax absolute inset-x-0 -top-[6%] h-[112%]">
                    <Image
                      src={plato.imagen}
                      alt={plato.imagenAlt}
                      fill
                      placeholder="blur"
                      style={{ filter: plato.ajuste, objectPosition: plato.encuadre }}
                      className="object-cover transition-transform duration-[760ms] ease-[var(--ease-suave)] group-hover:scale-[1.045]"
                      sizes="(max-width: 640px) 100vw, 50vw"
                      quality={85}
                    />
                    {plato.video && (
                      <VideoBucle
                        src={plato.video.src}
                        label={plato.video.label}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,46,61,0)_45%,rgba(13,46,61,0.55)_100%)] opacity-0 transition-opacity duration-500 ease-[var(--ease-suave)] group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>

                {/* El pie entra un poco después que la foto: la sección se
                    lee como un solo gesto en tres tiempos, no como tres
                    cosas apareciendo a la vez. */}
                <div className="pie flex flex-col">
                  <span className="mt-7 text-micro font-semibold tracking-[0.2em] text-bronce uppercase">
                    {plato.categoria}
                  </span>
                  <h3 className="mt-3 text-plato leading-[1.25] text-marino transition-colors duration-[260ms] group-hover:text-coral sm:text-[1.75rem]">
                    {plato.nombre}
                  </h3>
                  <p className="mt-4 max-w-[34rem] text-cuerpo leading-[1.7] text-tinta text-pretty">
                    {plato.descripcion}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
