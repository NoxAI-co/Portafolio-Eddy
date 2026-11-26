import type { Metadata } from "next";
import { CategoriaRepuestos } from "@/components/partequipos/repuestos/CategoriaRepuestos";
import { CATEGORIA_TREN_DE_RODAJE } from "@/components/partequipos/repuestos/categorias-repuestos";
import { KitDev } from "../_kit/KitDev";
import {
  carpetaKitGrupo,
  leerEstilos,
  leerSeccionesGrupo,
  zipCompletoBytes,
} from "../_kit/leer";

export const metadata: Metadata = {
  title: "Repuestos de tren de rodaje | Partequipos",
  robots: { index: false, follow: false },
};

// Réplica de la página de la categoría Tren de rodaje del sitio (hero, grupos
// de repuestos con el panel «Ver productos» y contacto), sin la barra ni el pie.
export default function RepuestosTrenDeRodajePage() {
  const carpeta = carpetaKitGrupo("categoria-repuestos");
  return (
    <>
      <main className="flex-1 bg-[#f0f0f0]">
        <CategoriaRepuestos categoria={CATEGORIA_TREN_DE_RODAJE} />
      </main>
      <KitDev
        secciones={leerSeccionesGrupo("categoria-repuestos")}
        estilos={leerEstilos()}
        zipCompleto={zipCompletoBytes(carpeta)}
        carpeta={carpeta}
        subtitulo="Partequipos · Categoría de repuestos"
      />
    </>
  );
}
