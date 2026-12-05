"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { useCerrado } from "./EstadoApertura";
import { IconoWhatsApp, TELEFONO_HREF, WHATSAPP } from "./reserva";


/**
 * Barra de acción fija en móvil.
 *
 * En un móvil la página mide unas diecisiete pantallas y las dos cosas
 * que más se buscan en la web de un restaurante — llamar y escribir —
 * quedaban enterradas. Aparece cuando el hero sale de pantalla, para no
 * competir con sus propias llamadas a la acción.
 */
export default function BarraMovil() {
  const [visible, setVisible] = useState(false);
  // Cerrados, nadie coge el teléfono: WhatsApp pasa delante.
  const cerrado = useCerrado();

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entrada]) => setVisible(!entrada.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      // Siempre en el DOM: así la transición tiene de dónde salir y
      // aria-hidden mantiene el lector de pantalla en el contenido.
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-arena/25 bg-marino-oscuro/95 px-4 pt-3 backdrop-blur-md transition-transform duration-300 ease-[var(--ease-suave)] md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <a
        href={cerrado ? WHATSAPP : TELEFONO_HREF}
        {...(cerrado ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        tabIndex={visible ? undefined : -1}
        className="flex h-13 flex-1 items-center justify-center gap-2.5 bg-coral text-cuerpo font-medium text-white transition-transform duration-150 active:scale-[0.975]"
      >
        {cerrado ? <IconoWhatsApp size={15} /> : <Phone size={15} aria-hidden="true" />}
        {cerrado ? "WhatsApp" : "Llamar"}
      </a>
      <a
        href={cerrado ? TELEFONO_HREF : WHATSAPP}
        {...(cerrado ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        tabIndex={visible ? undefined : -1}
        className="flex h-13 flex-1 items-center justify-center gap-2.5 border border-arena/45 text-cuerpo font-medium text-arena transition-transform duration-150 active:scale-[0.975]"
      >
        {cerrado ? <Phone size={15} aria-hidden="true" /> : <IconoWhatsApp size={15} />}
        {cerrado ? "Llamar" : "WhatsApp"}
      </a>
    </div>
  );
}
