import Gallery from "./Gallery/Gallery";
import Header from "./Header/Header";
import Hero from "./Hero/Hero";
import Carta from "./Carta/Carta";
// import MenuDiario from "./MenuDiario/MenuDiario";
import Contact from "./Contacto/Contacto";
import Footer from "./Footer/Footer";
import Opiniones from "./Opiniones/Opiniones";
import LaCasa from "./LaCasa/LaCasa";
import MenuNavidad from "./MenuNavidad/MenuNavidad";
import BarraMovil from "./components/BarraMovil";
import { navidadVigente } from "./navidad";

// La página se regenera cada hora: así el menú de Navidad desaparece
// solo el 27 de diciembre sin tener que volver a desplegar.
export const revalidate = 3600;

export default function Home() {
  const navidad = navidadVigente();

  return (
    <>
      <Header navidad={navidad} />
      <main id="contenido">
        <Hero navidad={navidad} />
        <Gallery />
        {/* El orden sigue lo que la gente viene a buscar: la carta es el
            contenido más pedido de la web de un restaurante, y las reseñas
            tranquilizan justo después de ver los precios. La alternancia
            oscuro / claro la lleva el fondo de cada sección, no el orden. */}
        {/* <MenuDiario /> */}
        {/* De temporada: el menú de Navidad va delante de la carta y se
            retira solo después del 26/12 (fecha en navidad.ts). Las
            secciones alternan blanco / azul, así que sin él la carta y
            La casa se cambian de fondo para no juntar dos del mismo color. */}
        {navidad && <MenuNavidad />}
        <Carta oscura={!navidad} />
        <LaCasa oscura={navidad} />
        <Opiniones />
        <Contact />
      </main>
      <Footer navidad={navidad} />
      <BarraMovil />
    </>
  );
}
