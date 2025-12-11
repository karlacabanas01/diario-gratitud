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
    loadEntries();
  }, []);

  const loadEntries = async () => {
    const data = await getEntries();
    setEntries(data);
  };

  const handleSubmit = async () => {
    if (!newText.trim()) return;
    setLoading(true);

    // Pausa para apreciar la animación "cósmica"
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const savedEntry = await createEntry(newText);

    if (savedEntry) {
      setEntries([savedEntry, ...entries]);
      setNewText("");
      setJustAddedId(savedEntry.id);
      setTimeout(() => setJustAddedId(null), 3000);
    } else {
      alert("Error al guardar en el cosmos.");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Desvanecer este recuerdo?")) return;
    const success = await deleteEntry(id);
    if (success) {
      setEntries(entries.filter((e) => e.id !== id));
    } else {
      alert("No se pudo borrar.");
    }
  };

  return (
    // FONDO: Gradiente profundo Noche + Lavanda
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-[#0f0c29] to-[#020205] p-4 md:p-8 font-sans text-slate-200">
      {/* ANIMACIÓN PANTALLA COMPLETA (Nebulosa) */}
      {loading && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center backdrop-blur-md transition-opacity">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-violet-500/30 border-t-violet-400 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-fuchsia-500/20 border-b-fuchsia-400 rounded-full animate-spin-reverse"></div>
          </div>
          <p className="text-violet-200 text-2xl font-light animate-pulse mt-8 tracking-widest">
            CONECTANDO...
          </p>
          <p className="text-fuchsia-300/70 mt-2 text-sm">
            Procesando tus emociones en la nube
          </p>
        </div>
      )}

      <div className="max-w-3xl mx-auto space-y-12">
        {/* Encabezado */}
        <header className="text-center space-y-3 py-8">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-200 to-indigo-300 tracking-tight ">
            ✨ IA Diario Emocional ✨
          </h1>
          <p className="text-violet-300/80 font-medium text-lg">
            Escribe para soltar. Lee para comprender.
          </p>
        </header>

        {/* Input (Estilo Vidrio Oscuro) */}
        <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/10 ring-1 ring-violet-500/20">
          <textarea
            className="w-full p-5 bg-violet-100/90 rounded-2xl border border-slate-700/50 focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none text-lg mb-4 placeholder-slate-400 text-slate-900 transition-all shadow-inner"
            rows={4}
            placeholder="¿Qué pensamientos orbitan tu mente hoy?..."
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            disabled={loading}
          />
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={loading || !newText.trim()}
              className="group relative px-8 py-3 rounded-full font-bold text-white overflow-hidden transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-600 group-hover:from-pink-500 group-hover:to-rose-500 transition-all"></div>
              <span className="relative z-10 flex items-center gap-2">
                Reflexión
              </span>
            </button>
          </div>
        </div>

        {/* Lista de Memorias */}
        <div className="space-y-6 pb-20">
          {entries.length === 0 ? (
            <div className="text-center py-20 opacity-30">
              <span className="text-7xl block mb-6 animate-pulse grayscale">
                🌑
              </span>
              <p className="text-xl font-light">
                El vacío espera tus estrellas.
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className={`relative bg-slate-800/40 backdrop-blur-sm p-7 rounded-2xl border transition-all duration-700
                  ${
                    justAddedId === entry.id
                      ? "border-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.3)] bg-slate-800/80"
                      : "border-white/5 hover:border-violet-500/30 hover:bg-slate-800/60 hover:shadow-xl"
                  }
                `}
              >
                {/* Botón Borrar */}
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="absolute top-4 right-4 text-slate-600 hover:text-red-400 transition-colors p-2 opacity-0 group-hover:opacity-100 hover:opacity-100"
                  title="Eliminar del cosmos"
                >
                  ✖
                </button>

                <div className="flex gap-3 items-center mb-5">
                  <span className="text-xs font-bold text-violet-400 uppercase tracking-widest border border-violet-500/20 px-2 py-1 rounded">
                    {new Date(entry.fecha).toLocaleDateString()}
                  </span>
                  <span className="px-3 py-1 bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 rounded-full text-xs font-bold uppercase shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                    {entry.sentimiento}
                  </span>
                </div>

                <p className="text-lg text-slate-200 mb-6 leading-relaxed font-light">
                  {entry.texto}
                </p>

                {/* Consejo de la IA */}
                <div className="relative bg-slate-900/50 p-5 rounded-xl border-l-2 border-fuchsia-500/50 overflow-hidden">
                  {/* Pequeño brillo decorativo */}
                  <div className="absolute -top-10 -right-10 w-20 h-20 bg-fuchsia-500/10 blur-2xl rounded-full"></div>

                  <p className="text-slate-300 italic text-sm relative z-10">
                    <span className="font-bold block mb-2 not-italic text-fuchsia-300 text-xs tracking-wider">
                      ✨ PERSPECTIVA ESTELAR:
                    </span>
                    "{entry.consejo}"
                  </p>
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
