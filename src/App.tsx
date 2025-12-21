import { useState, useEffect } from "react";
import {
  createEntry,
  deleteEntry,
  getEntries,
  type DiarioEntry,
} from "./service/api";

function App() {
  const [entries, setEntries] = useState<DiarioEntry[]>([]);
  const [newText, setNewText] = useState("");
  const [loading, setLoading] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getEntries();
      setEntries(data);
    };

    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!newText.trim()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Pausa dramática
    const savedEntry = await createEntry(newText);
    if (savedEntry) {
      setEntries([savedEntry, ...entries]);
      setNewText("");
      setJustAddedId(savedEntry.id);
      setTimeout(() => setJustAddedId(null), 3000);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Borrar esta memoria?")) return;
    const success = await deleteEntry(id);
    if (success) {
      setEntries(entries.filter((e) => e.id !== id));
    }
  };

  return (
    // FONDO: Un tono "Almendra Oscuro" (Stone-300 aprox). Mucho menos brillo.
    <div className="min-h-screen bg-[#E6E2D6] p-6 md:p-12 font-serif text-[#4A4A4A]">
      {/* PANTALLA DE CARGA (Tono Café) */}
      {loading && (
        <div className="fixed inset-0 bg-[#E6E2D6]/90 z-50 flex flex-col items-center justify-center backdrop-blur-sm">
          <div className="w-16 h-16 border-4 border-[#C5BDB0] border-t-[#8C7B6C] rounded-full animate-spin"></div>
          <p className="text-[#8C7B6C] mt-4 italic text-lg tracking-widest">
            Escribiendo en papel...
          </p>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        {/* ENCABEZADO */}
        <header className="text-center mb-10 space-y-3">
          <div className="inline-block text-4xl mb-2 opacity-80">🖋️</div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#5C5046] tracking-tight">
            Bitácora Personal
          </h1>
          <p className="text-[#8C7B6C] text-lg italic">
            Reflexiones tranquilas en un espacio seguro.
          </p>
        </header>

        {/* INPUT: Ya no es blanco puro. Es un tono crema suave (#F2F0E9) */}
        <div className="bg-[#F2F0E9] p-6 rounded-lg shadow-[0_2px_10px_rgba(92,80,70,0.1)] border border-[#DCD6CC] mb-12 relative">
          <label className="block text-xs font-bold text-[#8C7B6C] uppercase tracking-widest mb-3 pl-1">
            Escribe tu día
          </label>

          <textarea
            className="w-full p-4 bg-[#EBE8E1] rounded-md border-0 focus:ring-2 focus:ring-[#B0A695] text-[#5C5046] placeholder-[#A89F91] text-lg resize-none min-h-[140px] transition-all"
            placeholder="¿Qué estás pensando?..."
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            disabled={loading}
          />

          <div className="flex justify-end mt-4">
            <button
              onClick={handleSubmit}
              disabled={loading || !newText.trim()}
              className="bg-[#8C7B6C] hover:bg-[#6E5F52] text-[#F2F0E9] px-8 py-2 rounded shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase text-sm font-bold tracking-wider"
            >
              Guardar
            </button>
          </div>
        </div>

        {/* LISTA DE ENTRADAS */}
        <div className="space-y-6">
          {entries.length === 0 ? (
            <div className="text-center py-12 border-t border-b border-[#DCD6CC] opacity-60">
              <p className="italic text-xl text-[#8C7B6C]">
                "La calma es la cuna de la fuerza."
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className={`transition-all duration-700
                  ${
                    justAddedId === entry.id
                      ? "translate-y-4 opacity-0"
                      : "opacity-100"
                  }
                `}
                style={
                  justAddedId === entry.id
                    ? { opacity: 1, transform: "none" }
                    : {}
                }
              >
                {/* TARJETA DE ENTRADA: Crema suave, no blanco chillón */}
                <div className="bg-[#F2F0E9] p-6 md:p-8 rounded-lg shadow-sm border border-[#E6E2D6] hover:border-[#D6CEC3] transition-colors group relative">
                  {/* Fecha y Botón Borrar */}
                  <div className="flex justify-between items-center mb-4 border-b border-[#E6E2D6] pb-3">
                    <span className="text-[#8C7B6C] font-bold text-sm uppercase tracking-wide">
                      {new Date(entry.fecha).toLocaleDateString("es-CL", {
                        weekday: "short",
                        day: "numeric",
                        month: "long",
                      })}
                    </span>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="text-[#C5BDB0] hover:text-[#8C4B4B] transition-colors"
                      title="Borrar"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Texto principal */}
                  <p className="text-[#5C5046] leading-relaxed text-lg mb-6 whitespace-pre-wrap font-medium">
                    {entry.texto}
                  </p>

                  {/* Footer: Sentimiento + Consejo */}
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center bg-[#EBE8E1] p-4 rounded text-sm">
                    <span className="inline-block px-3 py-1 bg-[#D6CEC3] text-[#6E5F52] rounded text-xs font-bold uppercase w-fit">
                      {entry.sentimiento}
                    </span>
                    <p className="text-[#6E5F52] italic flex-1">
                      <span className="font-bold not-italic mr-1 opacity-60">
                        IA:
                      </span>
                      "{entry.consejo}"
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
