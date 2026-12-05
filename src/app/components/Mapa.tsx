"use client";

import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";

const DIRECCION = "Carrer de Roger de Llúria 7, 08100 Mollet del Vallès";
const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(DIRECCION)}&output=embed`;
const ENLACE = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION)}`;

/**
 * El mapa entra solo cuando se pide.
 *
 * Un iframe de Google Maps en la carga inicial son cientos de kB de
 * terceros y cookies antes de que nadie lo haya pedido, lo que además
 * arrastra consentimiento. La fachada da la misma información util
 * (dónde está y cómo llegar) sin cargar nada de fuera.
 */
export default function Mapa() {
  const [cargado, setCargado] = useState(false);

  if (cargado) {
    return (
      <div className="relative h-full min-h-125 overflow-hidden border-t border-arena/30">
        <iframe
          src={EMBED}
          title="Ubicación de El Racó de Huelva en Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-100 flex-col justify-center overflow-hidden border-t border-arena/30 bg-marino/70 p-8 sm:p-12">

      <div className="flex flex-col">
        <span className="flex items-center gap-2.5">
          <MapPin size={17} className="text-coral-claro" aria-hidden="true" />
          <span className="text-micro font-semibold tracking-[0.2em] text-arena uppercase">
            Cómo llegar
          </span>
        </span>
        <p className="mt-4 max-w-[24rem] font-display text-pieza leading-[1.35] text-arena-clara">
          A dos minutos a pie de la estación de Mollet-Sant Fost
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <button
            type="button"
            onClick={() => setCargado(true)}
            className="flex h-12 cursor-pointer items-center justify-center border border-arena/45 px-6 text-cuerpo font-medium text-arena transition-[border-color,color] duration-200 hover:border-arena hover:text-arena-clara active:scale-[0.975]"
          >
            Ver el mapa aquí
          </button>
          <a
            href={ENLACE}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-12 items-center gap-2.5 text-cuerpo font-medium text-arena transition-colors duration-200 hover:text-arena-clara"
          >
            Abrir en Google Maps
            <ArrowRight
              size={15}
              className="transition-transform duration-300 ease-[var(--ease-suave)] group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <p className="mt-5 text-mini leading-[1.6] text-crema/50">
          El mapa lo carga Google. No se carga nada hasta que lo pides.
        </p>
      </div>
    </div>
  );
}
