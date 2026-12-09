"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

/** Un destino del menú. Si tiene `hijos`, se despliega como subcategorías. */
export type ItemMenu = { label: string; href?: string; hijos?: { label: string; href: string }[] };

const claseItem =
  "block rounded-xl px-3 py-2 text-sm font-medium text-[#5A6478] transition-colors hover:bg-[#F3F8F6] hover:text-[#087D63] focus-visible:bg-[#F3F8F6] focus-visible:text-[#087D63] focus-visible:outline-none";

/**
 * En páginas largas las imágenes se cargan mientras se desplaza y el destino se corre.
 * Al detenerse el desplazamiento, si el destino quedó desalineado, se vuelve a alinear.
 */
function alinearAlTerminar(destino: HTMLElement) {
  const margen = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
  let anterior = -1;
  let intentos = 0;
  const revisar = () => {
    intentos++;
    const quieto = window.scrollY === anterior;
    anterior = window.scrollY;
    if (quieto && Math.abs(destino.getBoundingClientRect().top - margen) > 8) {
      destino.scrollIntoView({ behavior: "auto", block: "start" });
    }
    if (intentos < 24) setTimeout(revisar, 250);
  };
  setTimeout(revisar, 250);
}

/**
 * Menú desplegable de la navegación principal (escritorio y móvil).
 * Se abre con clic/toque; se cierra al elegir un destino, al hacer clic fuera o con Escape.
 */
export default function NavDropdown({
  id,
  label,
  items,
  variant,
  onNavigate,
}: {
  id: string;
  label: string;
  items: ItemMenu[];
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const [abierto, setAbierto] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const cerrar = () => {
    setAbierto(false);
    setSub(null);
  };

  const alElegir = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Los destinos con sección (#) usan enlace normal: el enlace interno de Next acumula
    // anclas ("#a#b") y no se desplaza. Si ya estamos en esa página, se desplaza aquí mismo.
    const [ruta, ancla] = href.split("#");
    if (ancla && pathname === ruta) {
      e.preventDefault();
      window.history.pushState(null, "", href);
      const destino = document.getElementById(ancla);
      if (destino) {
        destino.scrollIntoView({ behavior: "smooth", block: "start" });
        alinearAlTerminar(destino);
      } else window.scrollTo({ top: 0, behavior: "smooth" });
    }
    cerrar();
    onNavigate?.();
  };

  const enlace = (href: string, texto: string) =>
    href.includes("#") ? (
      <a href={href} onClick={(e) => alElegir(e, href)} className={claseItem}>
        {texto}
      </a>
    ) : (
      <Link href={href} onClick={(e) => alElegir(e, href)} className={claseItem}>
        {texto}
      </Link>
    );

  // Clic o toque fuera del menú, y tecla Escape (en escritorio, donde es un panel flotante).
  useEffect(() => {
    if (!abierto || variant !== "desktop") return;
    const fuera = (e: PointerEvent) => {
      if (caja.current && !caja.current.contains(e.target as Node)) cerrar();
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cerrar();
        boton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto, variant]);

  const flecha = (activa: boolean) => (
    <ChevronDown
      size={14}
      aria-hidden="true"
      className={`transition-transform duration-200 ${activa ? "rotate-180" : ""}`}
    />
  );

  return (
    <div
      ref={caja}
      className={variant === "desktop" ? "relative" : ""}
      onBlur={(e) => {
        // Cierra al salir del menú con el teclado (Tab).
        if (variant === "desktop" && !e.currentTarget.contains(e.relatedTarget as Node | null)) cerrar();
      }}
    >
      <button
        ref={boton}
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-haspopup="true"
        aria-controls={`menu-${id}-${variant}`}
        className={
          variant === "desktop"
            ? "flex items-center gap-1 whitespace-nowrap text-[13px] lg:text-sm font-medium text-[#5A6478] transition-colors hover:text-[#1B3A7A]"
            : "flex w-full items-center justify-between py-2.5 text-sm font-medium text-[#5A6478] hover:text-[#1B3A7A]"
        }
      >
        {label}
        {flecha(abierto)}
      </button>

      {abierto && (
        <div
          id={`menu-${id}-${variant}`}
          className={
            variant === "desktop"
              ? "absolute left-1/2 top-full z-50 mt-5 w-64 -translate-x-1/2 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/5"
              : "mb-1 ml-1 border-l-2 border-[#087D63]/25 pl-2"
          }
        >
          <ul className="space-y-0.5">
            {items.map((it) => (
              <li key={it.label}>
                {it.hijos ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setSub((s) => (s === it.label ? null : it.label))}
                      aria-expanded={sub === it.label}
                      aria-controls={`menu-${id}-${it.label}-${variant}`}
                      className={`${claseItem} flex w-full items-center justify-between text-left`}
                    >
                      {it.label}
                      {flecha(sub === it.label)}
                    </button>
                    {sub === it.label && (
                      <ul
                        id={`menu-${id}-${it.label}-${variant}`}
                        className="mb-1 ml-3 mt-0.5 space-y-0.5 border-l-2 border-[#087D63]/25 pl-2"
                      >
                        {it.hijos.map((h) => (
                          <li key={h.href}>{enlace(h.href, h.label)}</li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  enlace(it.href as string, it.label)
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
