"use client";

import { useEffect, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const todos = [
  { label: "Inicio", href: "#hero", id: "hero" },
  { label: "Galería", href: "#galeria", id: "galeria" },
  { label: "Navidad", href: "#navidad", id: "navidad" },
  { label: "Carta", href: "#carta", id: "carta" },
  { label: "La casa", href: "#la-casa", id: "la-casa" },
  { label: "Opiniones", href: "#opiniones", id: "opiniones" },
  { label: "Contacto", href: "#contacto", id: "contacto" },
];
const sinNavidad = todos.filter((item) => item.id !== "navidad");

export default function Header({ navidad = true }: { navidad?: boolean }) {
  const navItems = navidad ? todos : sinNavidad;
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Marca en la navegacion la seccion que se esta leyendo. El original
  // guardaba este estado pero no lo actualizaba nunca.
  // La activa es la última sección cuyo borde superior ya ha pasado una
  // línea a un tercio de la pantalla. Con IntersectionObserver por
  // proporción visible, las secciones muy altas (la galería mide varias
  // pantallas) nunca llegaban al umbral y no se marcaban.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = navItems[0].id;
      for (const item of navItems) {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top <= line) current = item.id;
      }
      // Al llegar al final, la última sección puede no alcanzar la línea.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = navItems[navItems.length - 1].id;
      }
      setCurrentSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [navItems]);

  return (
    <>
      {/* Microdatos JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: "El Racó de Huelva",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Carrer Roger de Llúria, 7",
              addressLocality: "Mollet del Vallès",
              addressCountry: "ES",
            },
            telephone: "+34 658 890 607",
            servesCuisine: "Mediterránea",
          }),
        }}
      />

      <header
        className={`fixed top-0 left-0 z-50 w-full border-b transition-[background-color,border-color] duration-300 ease-[var(--ease-suave)] backdrop-blur-md ${
          scrolled
            ? "border-arena/25 bg-marino-oscuro/90"
            : "border-arena/15 bg-marino-oscuro/45"
        }`}
        role="banner"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          {/* Escritorio */}
          <div className="hidden items-center justify-between gap-10 py-4 md:flex">
            <Link href="/" className="flex flex-shrink-0 items-center gap-4">
              <span className="flex h-13 w-13 flex-shrink-0 items-center justify-center rounded-full bg-crema p-1.5">
                {/* width/height explicitos en vez de fill: con fill, Next pedia el
                    logo a 3840px de ancho para una caja de 52px. Y sin priority:
                    el logo aparece dos veces (escritorio y movil) y dos precargas
                    del mismo recurso se pisaban; ademas el LCP es la foto del hero. */}
                <Image
                  src="/logo.png"
                  alt="Logo El Racó de Huelva"
                  width={52}
                  height={52}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-display text-plato leading-none tracking-[0.055em] text-crema">
                  El Racó de Huelva
                </span>
                <span className="flex items-center gap-1.5 text-nota leading-none text-arena/85">
                  <MapPin size={11} aria-hidden="true" focusable="false" />
                  Mollet del Vallès
                </span>
              </span>
            </Link>

            <nav className="flex flex-1 justify-center" aria-label="Navegación principal">
              <ul className="flex gap-7 lg:gap-9">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      title={`Ir a la sección ${item.label}`}
                      aria-current={currentSection === item.id ? "page" : undefined}
                      className={`nav-link text-cuerpo transition-colors duration-200 hover:text-arena ${ currentSection === item.id ? "text-arena" : "text-crema" }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="tel:+34658890607"
              aria-label="Llamar a El Racó de Huelva para reservar mesa"
              className="flex flex-shrink-0 items-center gap-2.5 bg-coral px-6 py-3 text-cuerpo font-medium whitespace-nowrap text-white transition-[background-color,transform] duration-200 hover:bg-coral-fuerte active:scale-[0.975]"
            >
              <Phone size={14} aria-hidden="true" focusable="false" />
              {/* En escritorio un tel: no suele abrir nada: el número
                  tiene que leerse en el propio botón. */}
              <span>
                Reservar
                <span className="hidden tabular-nums text-white/85 lg:inline"> · 658 89 06 07</span>
              </span>
            </a>
          </div>

          {/* Móvil */}
          <div className="flex items-center justify-between gap-3 py-3 md:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-crema p-1">
                <Image
                  src="/logo.png"
                  alt="Logo El Racó de Huelva"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-display text-guia leading-none tracking-[0.04em] text-crema">
                  El Racó de Huelva
                </span>
                <span className="text-nota leading-none text-arena/85">
                  Mollet del Vallès
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center border border-arena/40 text-crema transition-transform duration-150 active:scale-95"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              aria-controls="menu-movil"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <nav
              id="menu-movil"
              className="reveal border-t border-arena/20 pb-4 md:hidden"
              data-visible="true"
              aria-label="Navegación móvil"
            >
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      title={`Ir a la sección ${item.label}`}
                      className="flex h-13 items-center border-b border-arena/15 text-cuerpo text-crema"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="tel:+34658890607"
                className="mt-5 flex h-13 items-center justify-center gap-2.5 bg-coral text-cuerpo font-medium text-white transition-transform duration-150 active:scale-[0.975]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone size={15} aria-hidden="true" focusable="false" />
                Reservar mesa
              </a>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
