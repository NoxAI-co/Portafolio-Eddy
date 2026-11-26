// Datos de las páginas de categoría de repuestos, tomados del sitio de
// Partequipos (…/categoria-repuestos-para-maquinaria-pesada/<categoría>/):
// textos del hero, marcas, grupos de repuestos con sus productos (lo que
// muestra el panel «Ver productos») y el texto de WhatsApp del contacto.
export type MarcaCategoria = {
  nombre: string;
  logo: { src: string; ancho: number; alto: number };
  foto: string;
  /** Color de la marca: forma inclinada, tinte de la foto y flecha. */
  color: string;
  /** Tono oscuro del color, para la forma de atrás. */
  colorOscuro: string;
  href: string;
};

export type GrupoRepuestos = {
  id: string;
  titulo: string;
  imagen: string;
  productos: string[];
};

export type CategoriaRepuestosDatos = {
  nombre: string;
  /** Nombre en minúsculas para «Marcas de …» y «Elige el repuesto de …». */
  nombreFrase: string;
  presentacion: string;
  hero: string;
  marcas: MarcaCategoria[];
  grupos: GrupoRepuestos[];
  whatsapp: string;
};

const SITIO = "https://partequipos.vercel.app";
const F = "/partequipos/repuestos/filtracion";

export const CATEGORIA_FILTRACION: CategoriaRepuestosDatos = {
  nombre: "FILTRACIÓN",
  nombreFrase: "filtración",
  presentacion:
    "Filtros de aire, aceite, combustible e hidráulicos para maquinaria pesada. Mantenimiento preventivo con productos de reposición.",
  hero: `${F}/hero.png`,
  marcas: [
    {
      nombre: "Filtros Donaldson",
      logo: { src: `${F}/donaldson-logo.png`, ancho: 572, alto: 179 },
      foto: `${F}/donaldson-cabecera.jpg`,
      color: "#007cc4",
      colorOscuro: "#10618d",
      href: `${SITIO}/repuestos-maquinaria-pesada-colombia/categoria-repuestos-para-maquinaria-pesada/filtracion-para-maquinaria-pesada/filtros-donaldson-maquinaria-pesada/`,
    },
  ],
  grupos: [
    {
      id: "aceite",
      titulo: "FILTRO DE ACEITE PARA MAQUINARIA PESADA",
      imagen: `${F}/grupo-1.webp`,
      productos: [
        "Filtro de Aceite Motor para Maquinaria Pesada",
        "Filtro de Aceite Transmisión para Maquinaria Pesada",
      ],
    },
    {
      id: "aire",
      titulo: "FILTRO DE AIRE PARA MAQUINARIA PESADA",
      imagen: `${F}/grupo-2.webp`,
      productos: [
        "Filtro de Aire Acondicionado para Maquinaria Pesada",
        "Filtro de Aire Externo para Maquinaria Pesada",
        "Filtro de Aire Interno para Maquinaria Pesada",
        "Filtro de Aire Kits para Maquinaria Pesada",
        "Filtro de Aire Prefiltro para Maquinaria Pesada",
        "Filtro de Aire Separador Aire para Maquinaria Pesada",
        "Filtro de Aire Otros Aire para Maquinaria Pesada",
      ],
    },
    {
      id: "limpieza",
      titulo: "FILTRO DE LIMPIEZA PARA MAQUINARIA PESADA",
      imagen: `${F}/grupo-3.webp`,
      productos: ["Filtro de Limpieza Clean Solution para Maquinaria Pesada"],
    },
    {
      id: "combustible",
      titulo: "FILTRO DE COMBUSTIBLE PARA MAQUINARIA PESADA",
      imagen: `${F}/grupo-4.webp`,
      productos: [
        "Filtro de Combustible Motor Primario para Maquinaria Pesada",
        "Filtro de Combustible Separador Agua para Maquinaria Pesada",
        "Filtro de Combustible Linea para Maquinaria Pesada",
        "Filtro de Combustible Malla de Llenado para Maquinaria Pesada",
        "Filtro de Combustible Succión Tanque para Maquinaria Pesada",
      ],
    },
    {
      id: "hidraulico",
      titulo: "FILTRO HIDRÁULICO PARA MAQUINARIA PESADA",
      imagen: `${F}/grupo-5.webp`,
      productos: [
        "Filtro Hidráulico Aceite para Maquinaria Pesada",
        "Filtro Hidráulico Dirección para Maquinaria Pesada",
        "Filtro Hidráulico Piloto para Maquinaria Pesada",
        "Filtro Hidráulico Retorno Tanque Hidráulico para Maquinaria Pesada",
        "Filtro Hidráulico Succión Tanque Hidráulico para Maquinaria Pesada",
        "Filtro Hidráulico Respiradero para Maquinaria Pesada",
        "Filtro Hidráulico Drenado para Maquinaria Pesada",
        "Filtro Hidráulico Magnético para Maquinaria Pesada",
      ],
    },
    {
      id: "otros",
      titulo: "OTROS REPUESTOS PARA MAQUINARIA PESADA",
      imagen: `${F}/grupo-6.webp`,
      productos: [
        "Otros Kits para Maquinaria Pesada",
        "Otros Filtro Refrigerante para Maquinaria Pesada",
      ],
    },
  ],
  whatsapp:
    "https://wa.me/573176707071?text=Hola%2C+quiero+informaci%C3%B3n+sobre+repuestos+filtraci%C3%B3n.",
};

const T = "/partequipos/repuestos/tren-de-rodaje";

// Tren de rodaje: sin sección de marcas en el sitio; 7 grupos (la tarjeta que
// queda sola en la última fila va centrada).
export const CATEGORIA_TREN_DE_RODAJE: CategoriaRepuestosDatos = {
  nombre: "TREN DE RODAJE",
  nombreFrase: "tren de rodaje",
  presentacion:
    "Cadenas, rodillos, ruedas guía y sprockets del tren de rodaje para excavadoras y tractores. Piezas de desgaste con reposición y respaldo técnico.",
  hero: `${T}/hero.jpg`,
  marcas: [],
  grupos: [
    {
      id: "cadena",
      titulo: "CADENA PARA MAQUINARIA PESADA",
      imagen: `${T}/grupo-1.webp`,
      productos: [
        "Cadena para Excavadora Maquinaria Pesada",
        "Cadena para Bulldozer Maquinaria Pesada",
        "Sección de cadena para Excavadora Maquinaria Pesada",
        "Sección de cadena para Bulldozer Maquinaria Pesada",
        "Pin y Buje de cadena para excavadora Maquinaria Pesada",
        "Pin y Buje de cadena para Bulldozer Maquinaria Pesada",
      ],
    },
    {
      id: "zapatas",
      titulo: "ZAPATAS PARA MAQUINARIA PESADA",
      imagen: `${T}/grupo-2.webp`,
      productos: [
        "Zapatas para Excavadora Maquinaria Pesada",
        "Zapatas para Bulldozer Maquinaria Pesada",
      ],
    },
    {
      id: "aro-dentado",
      titulo: "ARO DENTADO PARA MAQUINARIA PESADA",
      imagen: `${T}/grupo-3.webp`,
      productos: [
        "Aro Dentado (sprocket) excavadora para Maquinaria Pesada",
        "Juego de Segmentos Bulldozer para Maquinaria Pesada",
      ],
    },
    {
      id: "carril-o-rodillo",
      titulo: "CARRIL O RODILLO PARA MAQUINARIA PESADA",
      imagen: `${T}/grupo-4.webp`,
      productos: [
        "Carril Inferior Sencillo Excavadora para Maquinaria Pesada",
        "Carril Inferior Sencillo Bulldozer para Maquinaria Pesada",
        "Carril Inferior Doble Excavadora para Maquinaria Pesada",
        "Carril Inferior Doble Bulldozer para Maquinaria Pesada",
        "Carril Superior para Excavadora Maquinaria Pesada",
        "Carril Superior para Bulldozer Maquinaria Pesada",
        "Guardacarril para Excavadora Maquinaria Pesada",
        "Guardacarril para Bulldozer Maquinaria Pesada",
      ],
    },
    {
      id: "rueda-guia",
      titulo: "RUEDA GUIA PARA MAQUINARIA PESADA",
      imagen: `${T}/grupo-5.webp`,
      productos: [
        "Rueda Guia para Excavadora Maquinaria Pesada",
        "Rueda Guia para Bulldozder Maquinaria Pesada",
        "Tenedor para excavadora Maquinaria Pesada",
        "Cilindro Tensor para excavadora Maquinaria Pesada",
        "Cilindro Tensor para Bulldozer Maquinaria Pesada",
        "Conjunto Tensor de Cadena para excavadora Maquinaria Pesada",
        "Conjunto Tensor de Cadena para bulldozer Maquinaria Pesada",
      ],
    },
    {
      id: "tornilleria",
      titulo: "TORNILLERÍA PARA TREN DE RODAJE",
      imagen: `${T}/grupo-6.webp`,
      productos: [
        "Tornillo Zapata para excavadora Maquinaria Pesada",
        "Tornillo Zapata para bulldozera Maquinaria Pesada",
        "Tuerca Zapata para Excavadora Maquinaria Pesada",
        "Tuerca Zapata para bulldozer Maquinaria Pesada",
        "Tornillo Segmento para Bulldozer Maquinaria Pesada",
        "Tuerca Segmento para bulldozer Maquinaria Pesada",
        "Tornillo Aro Dentado para excavadora Maquinaria Pesada",
        "Tornillo Aro Dentado para bulldozer Maquinaria Pesada",
        "Tornillo Carril/ Rodillo para excavadora Maquinaria Pesada",
        "Tornillo Carril/ Rodillo para Bulldozer Maquinaria Pesada",
        "Otros para tren de rodaje Maquinaria Pesada",
      ],
    },
    {
      id: "oruga-de-caucho",
      titulo: "ORUGA DE CAUCHO PARA MAQUINARIA PESADA",
      imagen: `${T}/grupo-7.webp`,
      productos: ["Oruga de Caucho miniexcavadora para Maquinaria Pesada"],
    },
  ],
  whatsapp:
    "https://wa.me/573176707071?text=Hola%2C+quiero+informaci%C3%B3n+sobre+repuestos+tren+de+rodaje.",
};
