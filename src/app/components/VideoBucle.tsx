"use client";

import { useEffect, useRef, useState } from "react";

type VideoBucleProps = {
  src: string;
  /** Descripción para lectores de pantalla: el vídeo no lleva sonido ni texto. */
  label: string;
  className?: string;
};

/**
 * Clip corto, mudo y en bucle que se pone encima de una foto.
 *
 * La foto de debajo hace de póster: el vídeo no se descarga hasta que la
 * tarjeta entra en pantalla (preload="none") y solo aparece cuando ya está
 * reproduciendo, así nunca se ve un rectángulo negro. Fuera de pantalla se
 * pausa para no gastar batería. Con "reducir movimiento" no se reproduce:
 * se queda la foto.
 */
export default function VideoBucle({ src, label, className = "" }: VideoBucleProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reproduciendo, setReproduciendo] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Modo ahorro de datos o autoplay bloqueado: se queda la foto.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      onPlaying={() => setReproduciendo(true)}
      className={`transition-opacity duration-700 ease-[var(--ease-suave)] ${
        reproduciendo ? "opacity-100" : "opacity-0"
      } ${className}`.trim()}
    />
  );
}
