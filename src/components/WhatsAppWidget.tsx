"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { buscar, normalizar } from "@/data/buscador";
import { RAIZ, AVISO_SALUD, TEMA_DE_SALUD, sugerencias, recomendable, type Nodo, type Sugerencia } from "@/data/asistente";

const WA_URL = "https://wa.me/573203358826";

function IconWhatsApp({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const OPCION =
  "text-left bg-white border-2 border-[#1B3A7A]/20 text-[#1B3A7A] text-xs font-semibold px-3 py-2.5 rounded-xl hover:bg-[#1B3A7A] hover:text-white hover:border-[#1B3A7A] transition-all duration-200 shadow-sm";

function Burbuja({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <div className="w-7 h-7 rounded-full bg-[#1B3A7A] flex items-center justify-center flex-shrink-0">
        <span className="text-white text-[10px] font-bold">Y</span>
      </div>
      <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[85%] text-gray-700 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}

const Mensaje = ({ texto }: { texto: string }) => (
  <div className="flex justify-end">
    <div className="bg-[#DCF8C6] rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm max-w-[80%]">
      <p className="text-[#1B3A7A] text-sm">{texto}</p>
    </div>
  </div>
);

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [camino, setCamino] = useState<Nodo[]>([]);
  const [escrito, setEscrito] = useState("");
  const [consulta, setConsulta] = useState("");
  const [visibles, setVisibles] = useState(3);
  const ultimoRef = useRef<HTMLDivElement>(null);
  const ruta = usePathname();
  const { isOpen: cartOpen, openCart, addItem, items, totalItems } = useCart();

  // Muestra el comienzo de la última respuesta.
  useEffect(() => {
    if (open) ultimoRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [open, camino, consulta]);

  const nodo = camino[camino.length - 1] ?? RAIZ;
  const deSalud = consulta !== "" && TEMA_DE_SALUD.test(normalizar(consulta));
  const lista: Sugerencia[] = consulta
    ? deSalud
      ? []
      : buscar(consulta).filter(recomendable)
    : sugerencias(nodo.productos ?? []);

  const reiniciar = (nuevo: Nodo[]) => {
    setCamino(nuevo);
    setConsulta("");
    setVisibles(3);
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!escrito.trim()) return;
    setConsulta(escrito.trim());
    setEscrito("");
    setVisibles(3);
  };

  const handleClose = () => setOpen(false);

  // Si el producto está en la página abierta, baja hasta él.
  const ver = (e: React.MouseEvent, p: Sugerencia) => {
    handleClose();
    if (p.href.split("#")[0] !== ruta) return;
    e.preventDefault();
    window.history.replaceState(null, "", p.href);
    document.getElementById(p.id)?.scrollIntoView({ behavior: "smooth" });
  };

  // El mensaje a Yesit lleva lo que la persona buscaba.
  const busca = consulta || camino.map((n) => n.opcion.replace(/^[^\p{L}]+/u, "")).join(" > ");
  const mensaje = busca
    ? `Hola Yesit! Estoy buscando: ${busca}. ¿Me ayudas a elegir y me confirmas disponibilidad? 🌿`
    : "Hola Yesit! Vi tu tienda de salud y me gustaría recibir más información. 🌿";
  const waTarget = `${WA_URL}?text=${encodeURIComponent(mensaje)}`;

  // Ocultar widget cuando el carrito está abierto para no tapar sus botones
  if (cartOpen) return null;

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">

      {/* ── Popup chat ── */}
      <div
        inert={!open}
        className={`w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] overflow-hidden transition-all duration-300 origin-bottom-right pointer-events-auto ${
          open
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header — colores de Tu Tienda */}
        <div className="bg-[#1B3A7A] px-4 py-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#3ED9C4]/20 border-2 border-[#3ED9C4]/40 flex items-center justify-center flex-shrink-0">
            <IconWhatsApp size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white text-sm leading-tight">Yesit González</p>
            <p className="text-white/70 text-xs">Asesor virtual · Tu Tienda de la Salud</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-2 h-2 bg-[#3ED9C4] rounded-full animate-pulse" />
              <span className="text-white/60 text-[10px]">En línea</span>
            </div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Cerrar chat"
            className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors flex-shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Área de conversación */}
        <div className="bg-[#ECE5DD] px-4 py-4 flex flex-col gap-3 max-h-[45dvh] overflow-y-auto overscroll-contain">
          {camino.length === 0 && !consulta && (
            <Burbuja>
              <p className="text-[#1B3A7A] font-semibold">👋 ¡Hola! Soy Yesit, tu asesor virtual.</p>
            </Burbuja>
          )}

          {(consulta || camino.length > 0) && (
            <div ref={ultimoRef} className="scroll-mt-2">
              <Mensaje texto={consulta || nodo.opcion} />
            </div>
          )}

          <Burbuja>
            {consulta
              ? deSalud
                ? AVISO_SALUD
                : lista.length
                  ? "Esto es lo que encontré:"
                  : "No encontré ese producto. Pregúntale a Yesit por WhatsApp y te ayuda."
              : nodo.pregunta}
          </Burbuja>

          {!consulta && nodo.hijos && (
            <div className="flex flex-col gap-2 ml-9">
              {nodo.hijos.map((h) => (
                <button key={h.opcion} type="button" onClick={() => reiniciar([...camino, h])} className={OPCION}>
                  {h.opcion}
                </button>
              ))}
            </div>
          )}

          {lista.slice(0, visibles).map((p) => {
            const enPedido = items.find((i) => i.name === p.pedido?.name)?.quantity;
            return (
              <div key={p.id} className="ml-9 rounded-xl bg-white p-3 shadow-sm">
                <div className="flex gap-3">
                  <span className="relative h-14 w-14 flex-shrink-0">
                    {p.img && <Image src={p.img} alt="" fill sizes="56px" className="object-contain" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold leading-snug text-[#1B3A7A]">{p.nombre}</p>
                    <p className="text-xs font-extrabold text-[#087D63]">{p.precio ?? "Precio por confirmar"}</p>
                  </div>
                </div>
                {p.porque && <p className="mt-1.5 text-xs leading-snug text-gray-600">{p.porque}</p>}
                <div className="mt-2 flex gap-2">
                  {p.pedido && (
                    <button
                      type="button"
                      onClick={() => addItem(p.pedido!)}
                      className="flex-1 rounded-lg bg-[#1B3A7A] py-2 text-xs font-bold text-white"
                    >
                      {enPedido ? `En tu pedido (${enPedido}) +1` : "Agregar"}
                    </button>
                  )}
                  <Link
                    href={p.href}
                    onClick={(e) => ver(e, p)}
                    className="flex-1 rounded-lg border-2 border-[#1B3A7A]/20 py-1.5 text-center text-xs font-bold text-[#1B3A7A]"
                  >
                    {p.pedido ? "Ver producto" : "Ver y elegir"}
                  </Link>
                </div>
              </div>
            );
          })}

          {lista.length > visibles && (
            <button type="button" onClick={() => setVisibles(visibles + 3)} className={`ml-9 ${OPCION}`}>
              Ver más opciones ({lista.length - visibles})
            </button>
          )}

          {(consulta || camino.length > 0) && (
            <div className="ml-9 flex gap-4 text-xs font-semibold text-[#1B3A7A]">
              <button type="button" onClick={() => reiniciar(consulta ? camino : camino.slice(0, -1))}>← Volver</button>
              <button type="button" onClick={() => reiniciar([])}>Empezar de nuevo</button>
            </div>
          )}
        </div>

        <form onSubmit={enviar} className="flex gap-2 border-t border-gray-100 bg-white px-3 py-2">
          <input
            value={escrito}
            onChange={(e) => setEscrito(e.target.value)}
            placeholder="O escribe lo que buscas…"
            aria-label="Escribe lo que buscas"
            className="min-w-0 flex-1 rounded-full bg-[#F4F6F9] px-4 py-2 text-base text-[#1B3A7A] outline-none"
          />
          <button type="submit" className="rounded-full bg-[#1B3A7A] px-4 text-xs font-bold text-white">
            Buscar
          </button>
        </form>

        <div className="bg-white px-4 pb-3">
          {totalItems > 0 && (
            <button
              type="button"
              onClick={openCart}
              className="mb-2 w-full rounded-xl border-2 border-[#1B3A7A] py-2 text-sm font-bold text-[#1B3A7A]"
            >
              Ver mi pedido ({totalItems})
            </button>
          )}
          <a
            href={waTarget}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold text-sm py-3 rounded-xl hover:bg-[#1ebe5d] transition-colors shadow-sm"
          >
            <IconWhatsApp size={18} />
            {busca ? "¡Continuar con Yesit!" : "Abrir chat"}
          </a>
          <p className="text-center text-gray-400 text-[10px] mt-2">
            La disponibilidad se confirma por WhatsApp
          </p>
        </div>
      </div>

      {/* ── Botón flotante ── */}
      <button
        onClick={() => setOpen(!open)}
        style={{ touchAction: "manipulation" }}
        aria-label={open ? "Cerrar chat" : "Abrir chat con Yesit"}
        className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-[0_8px_32px_rgba(37,211,102,0.5)] hover:shadow-[0_12px_48px_rgba(37,211,102,0.7)] hover:scale-110 transition-all duration-300 pointer-events-auto"
      >
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
            <span className="absolute inset-[-5px] rounded-full border-2 border-[#25D366]/30 animate-pulse" />
          </>
        )}
        <span className={`transition-all duration-200 ${open ? "rotate-90 scale-90" : "rotate-0 scale-100"}`}>
          {open
            ? <span className="text-xl font-bold leading-none">✕</span>
            : <IconWhatsApp size={30} />
          }
        </span>
      </button>
    </div>
  );
}
