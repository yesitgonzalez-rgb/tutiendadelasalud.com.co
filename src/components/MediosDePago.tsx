import Image from "next/image";
import { Landmark } from "lucide-react";
import { MEDIOS_DE_PAGO } from "@/data/pedido";

export function IconoPago({ medio }: { medio: (typeof MEDIOS_DE_PAGO)[number] }) {
  return (
    <span className={`flex h-10 w-16 items-center justify-center overflow-hidden rounded-lg border border-gray-200 ${medio.fondo}`}>
      {medio.logo ? (
        <Image src={medio.logo} alt="" width={64} height={40} className="h-full w-full object-contain p-0.5" />
      ) : (
        <Landmark size={22} className="text-[#1B3A7A]" />
      )}
    </span>
  );
}

/** Bloque del pie de página, debajo de «Contáctenos». */
export default function MediosDePago() {
  return (
    <div role="group" aria-label="Medios de pago" className="mt-6">
      <h4 className="text-white font-display font-bold mb-3">Medios de pago</h4>
      <ul className="flex flex-wrap items-start gap-4">
        {MEDIOS_DE_PAGO.map((m) => (
          <li key={m.nombre} className="flex flex-col items-center gap-1">
            <IconoPago medio={m} />
            <span className="text-xs text-white/60">{m.nombre}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/60">
        Haces tu pedido, confirmamos disponibilidad y te enviamos los datos para pagar por WhatsApp.
      </p>
    </div>
  );
}
