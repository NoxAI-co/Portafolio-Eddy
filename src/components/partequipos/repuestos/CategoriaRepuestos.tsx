"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type {
  CategoriaRepuestosDatos,
  GrupoRepuestos,
  MarcaCategoria,
} from "./categorias-repuestos";

// Página de categoría de repuestos, réplica de la del sitio de Partequipos
// (…/categoria-repuestos-para-maquinaria-pesada/filtracion-para-maquinaria-pesada/):
// hero con la foto de la categoría, marcas de la categoría, los grupos de
// repuestos en tarjetas («Cotizar» y «Ver productos») y el formulario de
// contacto. «Ver productos» abre un panel que sube desde abajo (en teléfono,
// pantalla completa) con buscador y los productos del grupo en tarjetas
// («Cotizar» y «Tienda»). «Cotizar», en el panel o en una tarjeta de grupo,
// cierra el panel, baja al formulario y deja escrito qué se quiere cotizar. Sin servidor en el lab, «Enviar» abre
// WhatsApp con los datos del formulario.
const ROJO = "#e5242d";
const TINTA = "#100f0f";
const WHATSAPP = "573176707071";

export function CategoriaRepuestos({
  categoria: c,
}: {
  categoria: CategoriaRepuestosDatos;
}) {
  const [grupoAbierto, setGrupoAbierto] = useState<GrupoRepuestos | null>(null);
  const [cotizar, setCotizar] = useState<{ texto: string; vez: number } | null>(
    null,
  );

  const pedirCotizacion = (texto: string) => {
    setGrupoAbierto(null);
    setCotizar((p) => ({ texto, vez: (p?.vez ?? 0) + 1 }));
    // deja cerrar el panel antes de bajar al formulario
    requestAnimationFrame(() =>
      document
        .getElementById("contacto-repuestos")
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <div className="bg-[#f0f0f0] text-[#100f0f]">
      <Hero categoria={c} />

      {c.marcas.length > 0 && (
        <section
          aria-labelledby="marcas-de-la-categoria"
          className="mx-auto mb-6 max-w-[1100px] px-5 md:mb-12"
        >
          <h2
            id="marcas-de-la-categoria"
            className="m-0 mb-4 text-center text-[29px] leading-[1.2] font-medium md:mb-8 md:text-[35px]"
          >
            Marcas de {c.nombreFrase}
          </h2>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {c.marcas.map((m) => (
              <li key={m.nombre}>
                <BannerMarca marca={m} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        id="que-incluye"
        aria-labelledby="que-incluye-titulo"
        className="rounded-[30px] bg-white px-5 pt-5 pb-10 md:mb-4 md:p-8"
      >
        <h2
          id="que-incluye-titulo"
          className="m-0 mb-8 text-center text-[29px] leading-[1.2] font-medium text-balance md:text-[35px]"
        >
          Elige el repuesto de {c.nombreFrase} que necesitas
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-[30px] p-0 md:grid-cols-4 md:gap-y-8 lg:grid-cols-6">
          {c.grupos.map((g, i) => (
            <li
              key={g.id}
              className={`flex flex-col md:col-span-2 ${centrado(i, c.grupos.length)}`}
            >
              <TarjetaGrupo
                grupo={g}
                onCotizar={() =>
                  pedirCotizacion(`Quiero cotizar: ${tituloOracion(g.titulo)}.`)
                }
                onVerProductos={() => setGrupoAbierto(g)}
              />
            </li>
          ))}
        </ul>
      </section>

      <Contacto categoria={c} cotizar={cotizar} />

      <PanelProductos
        grupo={grupoAbierto}
        onCerrar={() => setGrupoAbierto(null)}
        onElegir={(p) => pedirCotizacion(`Quiero cotizar: ${p}.`)}
      />
    </div>
  );
}

// La tarjeta que queda sola en la última fila va al centro, como en el sitio.
// Cada tarjeta ocupa 2 columnas de una rejilla de 4 (tablet, 2 por fila) o
// de 6 (escritorio, 3 por fila).
function centrado(i: number, total: number) {
  const clases: string[] = [];
  if (total % 2 === 1 && i === total - 1) clases.push("md:max-lg:col-start-2");
  if (total % 3 === 1 && i === total - 1) clases.push("lg:col-start-3");
  if (total % 3 === 2 && i === total - 2) clases.push("lg:col-start-2");
  return clases.join(" ");
}

// «FILTRO DE ACEITE PARA MAQUINARIA PESADA» → «Filtro de aceite para maquinaria pesada»
function tituloOracion(t: string) {
  const s = t.toLocaleLowerCase("es");
  return s.charAt(0).toLocaleUpperCase("es") + s.slice(1);
}

// Hero: la foto de la categoría a sangre en un recuadro redondeado, con un
// velo negro al 45 % y el título centrado; abajo, el «ratón» que baja a los
// grupos de repuestos.
function Hero({ categoria: c }: { categoria: CategoriaRepuestosDatos }) {
  return (
    <section className="px-[1.5%] pt-6 pb-0 md:pb-12">
      <div className="relative isolate flex h-[670px] items-center justify-center overflow-hidden rounded-[30px] md:h-[630px]">
        <Image
          src={c.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <span aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
        <div className="flex max-w-[1000px] flex-col items-center px-14 text-center text-white md:px-6">
          <h1 className="m-0 flex flex-col items-center font-medium">
            <span className="text-[39px] leading-[1.2] md:text-[55px]">
              Repuestos para maquinaria pesada
            </span>
            <span className="mt-8 text-[29px] leading-[1.2] md:mt-6 md:text-[35px]">
              {c.nombre}
            </span>
          </h1>
          <p className="m-0 mt-5 max-w-[650px] text-[13px] leading-[1.4] md:text-base">
            {c.presentacion}
          </p>
          <a
            href="#que-incluye"
            aria-label="Ir a los grupos de repuestos"
            className="mt-8 flex h-10 w-[25px] justify-center rounded-[50px] border-2 border-white pt-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span
              aria-hidden
              className="raton-rueda block h-2 w-1 rounded-full bg-white"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

// Banner de marca. Escritorio: la forma inclinada del color de la marca (y su
// sombra más oscura detrás) a la izquierda con el logo en una placa blanca, la
// foto de la marca teñida a la derecha, el nombre y «Ver marca». Teléfono:
// tarjeta blanca con una barra del color de la marca, el logo, el nombre y una
// flecha redonda.
function BannerMarca({ marca: m }: { marca: MarcaCategoria }) {
  return (
    <a
      href={m.href}
      aria-label={`Ver marca ${m.nombre}`}
      className="group relative isolate flex h-[88px] items-center overflow-hidden rounded-[14px] bg-white shadow-[0_1px_2px_rgb(16_15_15/0.06),0_6px_14px_-10px_rgb(16_15_15/0.25)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#100f0f] md:h-[108px] md:shadow-none"
    >
      {/* escritorio: foto teñida y formas inclinadas */}
      <span
        aria-hidden
        className="absolute inset-y-0 right-0 left-[38%] -z-10 hidden md:block"
      >
        <Image
          src={m.foto}
          alt=""
          fill
          sizes="660px"
          className="object-cover"
        />
        <span
          className="absolute inset-0 opacity-80 mix-blend-multiply"
          style={{
            background: `linear-gradient(90deg, ${m.color} 0%, ${m.color} 25%, transparent 70%)`,
          }}
        />
        <span className="absolute inset-0 bg-[linear-gradient(270deg,rgb(20_14_12/0.75)_0%,rgb(20_14_12/0.35)_28%,transparent_60%)]" />
      </span>
      <span
        aria-hidden
        className="absolute inset-y-0 left-[-100px] -z-10 hidden w-[382px] -skew-x-[30deg] rounded-r-2xl md:block"
        style={{ background: m.colorOscuro }}
      />
      <span
        aria-hidden
        className="absolute inset-y-0 left-[-100px] -z-10 hidden w-[360px] -skew-x-[30deg] rounded-r-2xl md:block"
        style={{ background: m.color }}
      />
      {/* barra de la marca en teléfono */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1 md:hidden"
        style={{ background: m.color }}
      />

      <span className="flex h-full w-[126px] shrink-0 items-center justify-center pr-[21px] pl-3 md:w-[233px] md:pr-14 md:pl-2.5">
        <span className="flex h-[60px] w-full items-center justify-center md:w-[186px] md:rounded-[10px] md:bg-white">
          <Image
            src={m.logo.src}
            alt=""
            width={m.logo.ancho}
            height={m.logo.alto}
            sizes="170px"
            className="h-auto max-h-[34px] w-auto max-w-[90%] object-contain md:max-h-[42px]"
          />
        </span>
      </span>
      <span className="min-w-0 flex-1 text-lg leading-tight font-bold text-[#100f0f] md:pl-9 md:text-[31.68px] md:text-black">
        {m.nombre}
      </span>
      <span className="mr-4 flex shrink-0 items-center md:mr-8">
        <span
          className="flex size-10 items-center justify-center rounded-full bg-[#100f0f] md:h-11 md:w-auto md:gap-6 md:bg-[rgb(16_15_15/0.85)] md:px-6"
          style={{ boxShadow: `0 0 0 1px ${m.color}99` }}
        >
          <span className="hidden text-base font-medium text-white md:inline">
            Ver marca
          </span>
          <svg
            viewBox="0 0 24 24"
            className="size-[18px] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            style={{ color: m.color }}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12h14M13 18l6-6M13 6l6 6" />
          </svg>
        </span>
      </span>
    </a>
  );
}

// Tarjeta de grupo: la foto cuadrada sobre gris y, montado sobre su borde de
// abajo, un panel blanco con el nombre y los botones «Cotizar» (rojo) y «Ver
// productos» (contorno rojo).
function TarjetaGrupo({
  grupo: g,
  onCotizar,
  onVerProductos,
}: {
  grupo: GrupoRepuestos;
  onCotizar: () => void;
  onVerProductos: () => void;
}) {
  const idTitulo = `grupo-${g.id}`;
  return (
    <>
      <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#f0f0f0]">
        <Image
          src={g.imagen}
          alt=""
          fill
          sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 30vw"
          className="object-contain mix-blend-multiply"
        />
      </div>
      <div className="relative mx-[5%] -mt-[34px] flex flex-1 flex-col items-center rounded-[30px] bg-white px-5 pt-[30px] pb-2.5 shadow-[0_8px_32px_rgb(0_0_0/0.08)]">
        <h3
          id={idTitulo}
          className="m-0 text-center text-lg leading-[1.2] font-bold text-balance md:text-xl"
        >
          {g.titulo}
        </h3>
        <div className="mt-auto flex flex-wrap justify-center gap-2.5 pt-4 pb-1">
          <button
            type="button"
            onClick={onCotizar}
            aria-label={`Cotizar ${g.titulo}`}
            className="inline-flex h-[37px] items-center gap-2 rounded-full border border-[#e5242d] bg-[#e5242d] px-3.5 text-[13px] font-medium text-white transition-colors hover:border-[#c81e26] hover:bg-[#c81e26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f] md:h-10 md:px-5 md:text-base"
          >
            <IconoMensaje className="size-4 md:size-[18px]" />
            Cotizar
          </button>
          <button
            type="button"
            onClick={onVerProductos}
            aria-haspopup="dialog"
            aria-describedby={idTitulo}
            className="inline-flex h-[37px] items-center rounded-full border border-[#e5242d] bg-white px-3.5 text-[13px] font-medium text-[#100f0f] transition-colors hover:bg-[#fdeeee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f] md:h-10 md:px-5 md:text-base"
          >
            Ver productos
          </button>
        </div>
      </div>
    </>
  );
}

// quita tildes y pasa a minúsculas, para buscar sin importar cómo se escriba
const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Panel «Ver productos»: un <dialog> modal que sube desde abajo (en teléfono,
// pantalla completa) sobre un velo oscuro. Asa, título del grupo con la
// cantidad, botón de cerrar, buscador y los productos en tarjetas (4 por fila
// en escritorio, 5 desde xl), cada una con «Cotizar» y «Tienda». Se cierra con el botón, con Esc
// o tocando el velo.
function PanelProductos({
  grupo,
  onCerrar,
  onElegir,
}: {
  grupo: GrupoRepuestos | null;
  onCerrar: () => void;
  onElegir: (producto: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();
  const idBuscar = useId();
  const [busqueda, setBusqueda] = useState("");
  // tarjeta elegida: la primera al abrir; muestra «Cotizar» y «Tienda»
  const [elegido, setElegido] = useState<string | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (grupo && !d.open) {
      setBusqueda("");
      setElegido(grupo.productos[0] ?? null);
      d.showModal();
    } else if (!grupo && d.open) d.close();
    // la página de atrás no se desplaza mientras el panel está abierto
    document.documentElement.style.overflow = grupo ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [grupo]);

  const productos = useMemo(() => {
    if (!grupo) return [];
    const q = normalizar(busqueda.trim());
    return q
      ? grupo.productos.filter((p) => normalizar(p).includes(q))
      : grupo.productos;
  }, [grupo, busqueda]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      onClose={onCerrar}
      onClick={(e) => {
        // tocar el velo (fuera de la hoja) cierra
        if (e.target === e.currentTarget) onCerrar();
      }}
      className="panel-productos fixed inset-0 m-0 mt-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-[#100f0f] backdrop:bg-[rgb(10_10_12/0.55)] md:top-auto md:bottom-0 md:mx-auto md:h-auto md:max-h-[calc(100dvh-8.5rem)] md:w-[calc(100%-120px)] md:rounded-t-[28px]"
    >
      {grupo && (
        <div className="flex h-full max-h-[inherit] flex-col px-4 md:px-9">
          <span
            aria-hidden
            className="mx-auto mt-3 block h-[5px] w-[52px] shrink-0 rounded-full bg-black/18"
          />
          <div className="relative flex shrink-0 items-center justify-center px-14 pt-2.5 md:pt-4">
            <h2
              id={idTitulo}
              tabIndex={-1}
              className="m-0 text-center text-[22px] leading-[1.2] font-semibold outline-none md:text-[30px]"
            >
              {grupo.titulo}{" "}
              <span className="font-medium text-[#56545a]">
                ({grupo.productos.length})
              </span>
            </h2>
            <button
              type="button"
              onClick={onCerrar}
              className="absolute top-1/2 right-0 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/6 transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f] md:size-12"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
              <span className="sr-only">Cerrar el listado</span>
            </button>
          </div>

          <div
            role="search"
            className="flex shrink-0 items-center gap-3 pt-3.5 pb-1 md:pt-3.5"
          >
            <label htmlFor={idBuscar} className="sr-only">
              Busca un producto
            </label>
            <svg
              viewBox="0 0 24 24"
              className="size-6 shrink-0 text-[#100f0f]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m20 20-4.6-4.6" />
            </svg>
            <input
              id={idBuscar}
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Busca un producto"
              autoComplete="off"
              spellCheck={false}
              className="h-11 w-full min-w-0 rounded-full border border-black/35 bg-white px-4 text-base outline-none focus-visible:border-[#100f0f] focus-visible:ring-2 focus-visible:ring-[#100f0f]"
            />
          </div>
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {busqueda
              ? `${productos.length} ${productos.length === 1 ? "producto" : "productos"}`
              : ""}
          </p>

          <div className="min-h-0 flex-1 overflow-y-auto pt-[18px] pb-12">
            {productos.length > 0 ? (
              <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 md:grid-cols-3 md:gap-3 lg:grid-cols-4 xl:grid-cols-5">
                {productos.map((p) => (
                  <li key={p}>
                    <TarjetaProducto
                      nombre={p}
                      imagen={grupo.imagen}
                      elegida={elegido === p}
                      onElegir={() => setElegido(p)}
                      onCotizar={() => onElegir(p)}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 py-8 text-center text-[#56545a]">
                No encontramos productos con «{busqueda}». Prueba con otra
                palabra.
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

// «Filtro de Aceite Motor para Maquinaria Pesada» → «Filtro de Aceite Motor» y
// «Tornillo Zapata para excavadora Maquinaria Pesada» → «Tornillo Zapata para
// excavadora»: el título del panel ya dice «para maquinaria pesada»
const nombreCorto = (p: string) =>
  p.replace(/\s+(para\s+)?maquinaria pesada$/i, "");

const TIENDA = "https://tienda.partequipos.com/catalogsearch/result/?q=";

// Tarjeta de producto del panel, pequeña: borde gris suave, la foto arriba de
// borde a borde en una franja baja (recortada: no se ve entera; es la del
// grupo, el sitio no tiene foto por producto), el nombre en mayúsculas y,
// siempre visibles y pegados al pie, un botón redondo con el ícono de tienda
// (abre la búsqueda en la tienda en línea) y, a su derecha, «Cotizar» (baja al
// formulario con el producto escrito).
// Tocar la tarjeta la marca como elegida (borde y fondo rojo tenue y un check
// en la esquina), como en la referencia; la elección la hace un botón que
// cubre la tarjeta y los dos botones van encima.
function TarjetaProducto({
  nombre,
  imagen,
  elegida,
  onElegir,
  onCotizar,
}: {
  nombre: string;
  imagen: string;
  elegida: boolean;
  onElegir: () => void;
  onCotizar: () => void;
}) {
  const corto = nombreCorto(nombre);
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border-2 transition-colors duration-200 ${
        elegida
          ? "border-[#e5242d] bg-[#fff5f5]"
          : "border-[#ececec] bg-white hover:border-[#d6d6d6]"
      }`}
    >
      <button
        type="button"
        onClick={onElegir}
        aria-pressed={elegida}
        aria-label={corto}
        className="absolute inset-0 z-0 rounded-[10px] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[#100f0f]"
      />
      <span className="pointer-events-none relative block aspect-[2/1] overflow-hidden bg-[#f0f0f0]">
        <Image
          src={imagen}
          alt=""
          fill
          sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 260px"
          className="object-cover mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        {elegida && (
          <span
            aria-hidden
            className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-[#e5242d] text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
        )}
      </span>
      <div className="pointer-events-none relative flex flex-1 flex-col px-3 pt-2.5 pb-3">
        <h3 className="m-0 mb-2.5 text-xs leading-[1.3] font-semibold text-[#1f1d1c] uppercase md:text-[13px]">
          {corto}
        </h3>
        <div className="pointer-events-auto mt-auto flex gap-1.5">
          {/* tienda en línea: solo el ícono; el nombre va en aria-label y
              en el título que aparece al dejar el cursor */}
          <a
            href={`${TIENDA}${encodeURIComponent(corto)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buscar ${corto} en la tienda (se abre en otra pestaña)`}
            title="Ver en la tienda"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#100f0f] text-[#e5242d] transition-colors hover:bg-[#2a2727] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f]"
          >
            <IconoTienda className="size-4" />
          </a>
          <button
            type="button"
            onClick={onCotizar}
            aria-label={`Cotizar ${nombre}`}
            className="inline-flex h-8 min-w-0 flex-1 items-center justify-center gap-1 rounded-full bg-[#e5242d] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#c81e26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f]"
          >
            <IconoMensaje className="size-3.5" />
            Cotizar
          </button>
        </div>
      </div>
    </article>
  );
}

// Formulario de contacto. Sin servidor en el lab: al enviar (con los campos
// obligatorios llenos) abre WhatsApp con los datos escritos. Cuando se pide
// una cotización desde una tarjeta o el panel, el mensaje llega escrito y el
// interés queda en «Cotizar productos».
const INTERESES = [
  ["cotizar", "Cotizar productos"],
  ["muestras", "Muestras/prototipos"],
  ["asesoria", "Asesoría general"],
  ["otro", "Otro"],
] as const;
const PERFILES = [
  ["empresa", "Empresa"],
  ["comprador", "Comprador"],
  ["emprendedor", "Emprendedor"],
  ["proveedor", "Proveedor"],
  ["empleado", "Empleado"],
  ["otro", "Otro"],
] as const;

function Contacto({
  categoria: c,
  cotizar,
}: {
  categoria: CategoriaRepuestosDatos;
  cotizar: { texto: string; vez: number } | null;
}) {
  const id = useId();
  const [interes, setInteres] = useState("");
  const [mensaje, setMensaje] = useState("");
  const mensajeRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!cotizar) return;
    setInteres("cotizar");
    setMensaje(cotizar.texto);
    // el foco va al mensaje cuando termina de bajar
    const t = window.setTimeout(
      () => mensajeRef.current?.focus({ preventScroll: true }),
      600,
    );
    return () => window.clearTimeout(t);
  }, [cotizar]);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.reportValidity()) return;
    const d = new FormData(f);
    const etiqueta = (
      lista: readonly (readonly [string, string])[],
      v: FormDataEntryValue | null,
    ) => lista.find(([k]) => k === v)?.[1];
    const lineas = [
      `Hola, soy ${d.get("nombre")}.`,
      etiqueta(INTERESES, d.get("interes")) &&
        `Estoy interesado en: ${etiqueta(INTERESES, d.get("interes"))}.`,
      etiqueta(PERFILES, d.get("perfil")) &&
        `Quién soy: ${etiqueta(PERFILES, d.get("perfil"))}.`,
      `${d.get("mensaje")}`,
      `Correo: ${d.get("correo")}`,
      d.get("telefono") && `Teléfono: ${d.get("telefono")}`,
    ].filter(Boolean);
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const campo =
    "h-11 w-full rounded-full border border-[#b9b9b9] bg-transparent px-4 text-base outline-none placeholder:text-[#8a8889] focus-visible:border-[#100f0f] focus-visible:ring-2 focus-visible:ring-[#100f0f]";

  return (
    <section
      aria-labelledby="contacto-repuestos"
      className="scroll-mt-6 px-5 pt-[30px] pb-3 md:px-[72px] md:pb-6"
    >
      <p className="m-0 text-center text-sm text-[#100f0f]">
        Contacto Partequipos
      </p>
      <h2
        id="contacto-repuestos"
        className="m-0 mt-3 text-center text-[32px] leading-[1.2] font-medium text-balance md:text-[45px]"
      >
        Si deseas más información, contáctanos
      </h2>
      <form
        noValidate
        onSubmit={enviar}
        className="mx-auto mt-8 max-w-[1300px]"
        aria-label={`Contacto sobre repuestos ${c.nombreFrase}`}
      >
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-2 text-[13px] font-bold">
            Estoy interesado en:{" "}
            <span className="font-normal text-[#6f6a66]">(opcional)</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {INTERESES.map(([v, t]) => (
              <Opcion
                key={v}
                name="interes"
                value={v}
                texto={t}
                checked={interes === v}
                onChange={() => setInteres(v)}
              />
            ))}
          </div>
        </fieldset>
        <fieldset className="m-0 mt-5 border-0 p-0">
          <legend className="mb-2 text-[13px] font-bold">
            Quién soy{" "}
            <span className="font-normal text-[#6f6a66]">(opcional)</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {PERFILES.map(([v, t]) => (
              <Opcion key={v} name="perfil" value={v} texto={t} />
            ))}
          </div>
        </fieldset>

        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-x-6">
          <div>
            <label
              htmlFor={`${id}-nombre`}
              className="mb-1.5 block text-[13px] font-bold"
            >
              Nombre <span className="text-[#e5242d]">*</span>
              <span className="sr-only"> (obligatorio)</span>
            </label>
            <input
              id={`${id}-nombre`}
              name="nombre"
              type="text"
              required
              autoComplete="name"
              placeholder="Nombre"
              className={campo}
            />
          </div>
          <div>
            <label
              htmlFor={`${id}-telefono`}
              className="mb-1.5 block text-[13px] font-bold"
            >
              Teléfono{" "}
              <span className="font-normal text-[#6f6a66]">(opcional)</span>
            </label>
            <input
              id={`${id}-telefono`}
              name="telefono"
              type="tel"
              autoComplete="tel"
              placeholder="Teléfono"
              aria-describedby={`${id}-telefono-ayuda`}
              className={campo}
            />
            <p id={`${id}-telefono-ayuda`} className="sr-only">
              Con indicativo si es fijo.
            </p>
          </div>
          <div className="md:col-span-2">
            <label
              htmlFor={`${id}-correo`}
              className="mb-1.5 block text-[13px] font-bold"
            >
              Correo <span className="text-[#e5242d]">*</span>
              <span className="sr-only"> (obligatorio)</span>
            </label>
            <input
              id={`${id}-correo`}
              name="correo"
              type="email"
              required
              autoComplete="email"
              placeholder="Correo electrónico"
              className={campo}
            />
          </div>
          <div className="md:col-span-2">
            <label
              htmlFor={`${id}-mensaje`}
              className="mb-1.5 block text-[13px] font-bold"
            >
              Mensaje <span className="text-[#e5242d]">*</span>
              <span className="sr-only"> (obligatorio)</span>
            </label>
            <textarea
              ref={mensajeRef}
              id={`${id}-mensaje`}
              name="mensaje"
              required
              rows={5}
              placeholder="Mensaje"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full resize-y rounded-[22px] border border-[#b9b9b9] bg-transparent px-4 py-3 text-base outline-none placeholder:text-[#8a8889] focus-visible:border-[#100f0f] focus-visible:ring-2 focus-visible:ring-[#100f0f]"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex h-10 items-center rounded-full px-6 text-[15px] font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f]"
            style={{ background: ROJO }}
          >
            Enviar
          </button>
          <a
            href={c.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#2e2e2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#100f0f]"
            style={{ background: TINTA }}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
            Escríbenos por WhatsApp
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
        </div>
        <p className="m-0 mt-4 text-[11px] text-[#56545a]">
          Los campos marcados con <span aria-hidden>*</span> son obligatorios.
          Usaremos tus datos únicamente para responder esta solicitud.
        </p>
      </form>
    </section>
  );
}

// Opción del formulario como píldora: el radio va oculto y la píldora se
// rellena de tinta cuando está elegida.
function Opcion({
  name,
  value,
  texto,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  texto: string;
  checked?: boolean;
  onChange?: () => void;
}) {
  return (
    <label className="cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        className="peer sr-only"
        {...(checked !== undefined ? { checked, onChange } : {})}
      />
      <span className="inline-flex h-8 items-center rounded-full border border-[#b9b9b9] px-3.5 text-[13px] transition-colors peer-checked:border-[#100f0f] peer-checked:bg-[#100f0f] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#100f0f] hover:border-[#100f0f]">
        {texto}
      </span>
    </label>
  );
}

// Tienda (sólida): toldo relleno y, separado por un respiro, el frente del
// local con la puerta calada.
function IconoTienda({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="currentColor"
      aria-hidden
    >
      <path d="M5.2 3.5h13.6a1 1 0 0 1 .95.68l1.5 4.6A2.7 2.7 0 0 1 16.5 11a2.7 2.7 0 0 1-4.5 0 2.7 2.7 0 0 1-4.5 0 2.7 2.7 0 0 1-4.75-2.22l1.5-4.6a1 1 0 0 1 .95-.68Z" />
      <path d="M4.5 12.9a4 4 0 0 0 3-.55 4.2 4.2 0 0 0 4.5 0 4.2 4.2 0 0 0 4.5 0 4 4 0 0 0 3 .55V19.5a1 1 0 0 1-1 1H14.2v-4.3a1 1 0 0 0-1-1h-2.4a1 1 0 0 0-1 1v4.3H5.5a1 1 0 0 1-1-1Z" />
    </svg>
  );
}

function IconoMensaje({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 20l1.3-3.9c-2.324-3.437-1.426-7.872 2.1-10.374 3.526-2.501 8.59-2.296 11.845.48 3.255 2.777 3.695 7.266 1.029 10.501-2.666 3.235-7.615 4.215-11.574 2.293L3 20" />
    </svg>
  );
}
