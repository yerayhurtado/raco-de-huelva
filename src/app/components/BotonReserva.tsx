"use client";

import { Phone } from "lucide-react";
import { useCerrado } from "./EstadoApertura";
import { IconoWhatsApp, TELEFONO_HREF, WHATSAPP } from "./reserva";

const primario =
  "flex h-14 w-full items-center justify-center gap-3 bg-coral px-10 text-cuerpo font-medium text-white transition-[background-color,transform] duration-200 hover:bg-coral-fuerte active:scale-[0.975] sm:w-auto";
const secundario =
  "flex h-14 w-full items-center justify-center gap-3 border border-arena/45 px-10 text-cuerpo font-medium text-arena transition-[border-color,color,transform] duration-200 hover:border-arena hover:text-arena-clara active:scale-[0.975] sm:w-auto";

/**
 * Botón principal del hero. Abiertos: llamar. Cerrados: nadie coge el
 * teléfono, así que el botón lleva a WhatsApp.
 */
export function BotonReservaHero() {
  const cerrado = useCerrado();

  return cerrado ? (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={primario}>
      <IconoWhatsApp />
      Reservar por WhatsApp
    </a>
  ) : (
    <a
      href={TELEFONO_HREF}
      aria-label="Llamar a El Racó de Huelva para reservar mesa"
      className={primario}
    >
      Reservar mesa
    </a>
  );
}

/** Par de botones con que cierra Contacto: el canal útil ahora va primero. */
export function AccionesContacto() {
  const cerrado = useCerrado();

  const llamar = (
    <a
      key="llamar"
      href={TELEFONO_HREF}
      aria-label="Llamar ahora a El Racó de Huelva"
      className={cerrado ? secundario : primario}
    >
      <Phone size={16} aria-hidden="true" />
      Llamar
    </a>
  );
  const escribir = (
    <a
      key="escribir"
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className={cerrado ? primario : secundario}
    >
      <IconoWhatsApp />
      WhatsApp
    </a>
  );

  return (
    <div className="flex flex-col items-center gap-5">
      {cerrado && (
        <p className="text-center text-cuerpo text-crema/80">
          Cerrado ahora: escríbenos por WhatsApp y te contestamos al abrir.
        </p>
      )}
      <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-6">
        {cerrado ? [escribir, llamar] : [llamar, escribir]}
      </div>
    </div>
  );
}
