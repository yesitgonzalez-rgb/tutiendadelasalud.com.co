/** Botones de color para referencias disponibles en varios colores. */
export default function SelectorColor({
  colores,
  valor,
  onChange,
}: {
  colores: string[];
  valor: string;
  onChange: (c: string) => void;
}) {
  return (
    <div role="group" aria-label="Elige el color" className="flex flex-wrap gap-1.5">
      {colores.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          aria-pressed={c === valor}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            c === valor
              ? "border-[#087D63] bg-[#087D63] text-white"
              : "border-gray-200 text-[#374151] hover:border-[#087D63]/50"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
