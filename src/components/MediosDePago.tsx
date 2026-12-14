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

/** Franja informativa del inicio. */
export default function MediosDePago() {
  return (
    <section aria-label="Medios de pago" className="bg-white py-6">
      <p className="mb-3 text-center text-xs font-bold uppercase tracking-widest text-[#1B3A7A]">Medios de pago</p>
      <ul className="flex flex-wrap items-start justify-center gap-6 px-4">
        {MEDIOS_DE_PAGO.map((m) => (
          <li key={m.nombre} className="flex flex-col items-center gap-1">
            <IconoPago medio={m} />
            <span className="text-xs text-[#5A6478]">{m.nombre}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 px-4 text-center text-xs text-[#6B7280]">
        Haces tu pedido, confirmamos disponibilidad y te enviamos los datos para pagar por WhatsApp.
      </p>
    </section>
  );
}
