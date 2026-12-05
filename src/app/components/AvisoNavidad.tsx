"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { navidadVigente } from "../navidad";

/**
 * El menú de Navidad es lo único de la web con fecha límite, y su sección
 * queda varias pantallas más abajo. Esta línea lo trae al primer vistazo.
 * La página la retira en el servidor a partir del 27; esta comprobación
 * en el cliente cubre una copia en caché anterior a esa fecha.
 */
export default function AvisoNavidad({ className = "" }: { className?: string }) {
  const [vigente, setVigente] = useState(true);

  useEffect(() => {
    setVigente(navidadVigente());
  }, []);

  if (!vigente) return null;

  return (
    <a
      href="#navidad"
      className={`group inline-flex items-center gap-2.5 border-b border-arena/40 pb-1 text-cuerpo text-arena-clara transition-colors duration-200 hover:border-arena ${className}`}
    >
      <span>
        Menú de Navidad <span aria-hidden="true">·</span> 25 y 26 dic{" "}
        <span aria-hidden="true">·</span> <span className="tabular-nums">59,95 €</span>
      </span>
      <ArrowRight
        size={16}
        className="text-arena transition-transform duration-300 ease-[var(--ease-suave)] group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
}
