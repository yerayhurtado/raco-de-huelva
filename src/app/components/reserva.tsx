// Datos de reserva compartidos: antes el teléfono y el enlace de WhatsApp
// estaban copiados en cinco componentes.

export const TELEFONO = "658 89 06 07";
export const TELEFONO_HREF = "tel:+34658890607";

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const whatsapp = (texto: string) =>
  `https://wa.me/34658890607?text=${encodeURIComponent(texto)}`;

export const WHATSAPP = whatsapp("Hola, me gustaría reservar mesa en El Racó de Huelva.");

export const WHATSAPP_NAVIDAD = whatsapp(
  [
    "Hola, quiero reservar el menú de Navidad de El Racó de Huelva.",
    "Día (25 o 26 de diciembre): ",
    "Hora: ",
    "Comensales: ",
    "Principales (uno por persona): ",
  ].join("\n"),
);

export function IconoWhatsApp({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.26-8.24zm-2.6 4.1c-.15 0-.4.06-.6.28-.21.22-.8.78-.8 1.9s.82 2.2.94 2.36c.11.15 1.6 2.44 3.87 3.42.54.23.96.37 1.29.48.54.17 1.04.15 1.43.09.43-.07 1.34-.55 1.53-1.08.19-.53.19-.98.13-1.08-.05-.09-.2-.15-.42-.26-.22-.11-1.34-.66-1.54-.73-.21-.08-.36-.12-.5.11-.16.22-.58.73-.71.88-.13.15-.26.17-.48.06-.22-.11-.94-.35-1.79-1.11-.66-.59-1.11-1.32-1.24-1.54-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.14-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.21-.68-1.65-.18-.44-.36-.38-.5-.38l-.43-.01z" />
    </svg>
  );
}
