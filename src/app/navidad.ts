// Menú de Navidad y San Esteban 2026. Todo lo que lo anuncia (la sección,
// el enlace del hero, la cabecera y el pie) mira esta fecha: el 27 de
// diciembre desaparece solo. Para la próxima campaña, cambiar la fecha.
export const ULTIMO_DIA_NAVIDAD = "2026-12-26";

/** Fecha de hoy en Mollet (AAAA-MM-DD), sea cual sea la zona del servidor. */
const hoyEnMadrid = (ahora: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(ahora);

export const navidadVigente = (ahora: Date = new Date()) =>
  hoyEnMadrid(ahora) <= ULTIMO_DIA_NAVIDAD;
