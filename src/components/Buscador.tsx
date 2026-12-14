"use client";
import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X, MessageCircle } from "lucide-react";
import { buscar } from "@/data/buscador";

const SUGERENCIAS = ["Colágeno", "Calcio", "Jabón", "Bloqueador", "Cepillo", "Cocina", "Gafas", "Mascotas"];

export default function Buscador({ className = "" }: { className?: string }) {
  const [abierto, setAbierto] = useState(false);
  const [consulta, setConsulta] = useState("");
  const ruta = usePathname();
  const resultados = buscar(consulta);
  const texto = consulta.trim();

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [abierto]);

  // Si el producto está en la página abierta, se cierra el panel y luego se baja hasta él.
  const ir = (e: MouseEvent, href: string, id: string) => {
    setAbierto(false);
    if (href.split("#")[0] !== ruta) return;
    e.preventDefault();
    setTimeout(() => {
      window.history.replaceState(null, "", href);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className={`text-[#1B3A7A] hover:text-[#3ED9C4] transition-colors ${className}`}
        aria-label="Buscar productos"
      >
        <Search size={22} />
      </button>

      {abierto &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-3 sm:p-6" onClick={() => setAbierto(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Buscar productos"
              className="flex max-h-[85dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 border-b border-gray-100 p-3">
                <Search size={20} className="ml-1 flex-shrink-0 text-[#5A6478]" />
                <input
                  autoFocus
                  type="search"
                  value={consulta}
                  onChange={(e) => setConsulta(e.target.value)}
                  placeholder="¿Qué producto buscas?"
                  aria-label="¿Qué producto buscas?"
                  className="min-w-0 flex-1 bg-transparent py-2 text-base text-[#1B3A7A] outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                <button type="button" onClick={() => setAbierto(false)} className="p-2 text-[#5A6478]" aria-label="Cerrar buscador">
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-y-auto overscroll-contain p-2">
                {!texto && (
                  <div className="flex flex-wrap gap-2 p-2">
                    {SUGERENCIAS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setConsulta(s)}
                        className="rounded-full bg-[#F4F6F9] px-4 py-2 text-sm font-medium text-[#1B3A7A] hover:bg-[#3ED9C4]/20"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {texto && (
                  <p className="px-2 py-1 text-xs text-[#6B7280]" aria-live="polite">
                    {resultados.length === 1 ? "1 producto" : `${resultados.length} productos`}
                  </p>
                )}

                <ul>
                  {resultados.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} onClick={(e) => ir(e, r.href, r.id)} className="flex items-center gap-3 rounded-xl p-2 hover:bg-[#F4F6F9]">
                        <span className="relative h-14 w-14 flex-shrink-0">
                          {r.img && <Image src={r.img} alt="" fill sizes="56px" className="object-contain" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold leading-snug text-[#1B3A7A]">{r.nombre}</span>
                          <span className="block text-xs text-[#6B7280]">{r.categoria}</span>
                        </span>
                        <span className="flex-shrink-0 text-sm font-extrabold text-[#1B3A7A]">{r.precio}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {texto && resultados.length === 0 && (
                  <div className="p-4 text-center">
                    <p className="mb-3 text-sm text-[#5A6478]">No encontramos «{texto}». Pregúntanos y te ayudamos.</p>
                    <a
                      href={`https://wa.me/573203358826?text=${encodeURIComponent(`Hola Yesit! Estoy buscando: ${texto}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <MessageCircle size={16} />
                      Preguntar por WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
