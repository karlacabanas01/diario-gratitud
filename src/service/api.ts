// src/service/api.ts

export interface DiarioEntry {
  id: string;
  fecha: string;
  texto: string;
  sentimiento: string;
  consejo: string;
}

let memoryStorage: DiarioEntry[] = [];

const analizarEmocion = (texto: string) => {
  const t = texto.toLowerCase();
  if (t.includes("triste") || t.includes("pena") || t.includes("mal"))
    return "Melancolía";
  if (t.includes("feliz") || t.includes("bien") || t.includes("amor"))
    return "Gratitud";
  if (t.includes("miedo") || t.includes("ansiedad")) return "Incertidumbre";
  if (t.includes("rabia") || t.includes("odio")) return "Fuego";
  return "Calma";
};

const generarConsejo = (sentimiento: string) => {
  const consejos = {
    Melancolía: [
      "Esto también pasará.",
      "Date permiso para sentir.",
      "Mañana será otro día.",
    ],
    Gratitud: [
      "Guarda esta luz para después.",
      "Comparte tu alegría.",
      "Eres afortunada.",
    ],
    Incertidumbre: [
      "Respira profundo.",
      "Un paso a la vez.",
      "Confía en el proceso.",
    ],
    Fuego: [
      "Usa esta energía para crear.",
      "No te quemes a ti misma.",
      "Busca el centro.",
    ],
    Calma: [
      "Disfruta el silencio.",
      "Fluye como el agua.",
      "Observa sin juzgar.",
    ],
  };
  // @ts-ignore
  const lista = consejos[sentimiento] || consejos["Calma"];
  return lista[Math.floor(Math.random() * lista.length)];
};

export const getEntries = async (): Promise<DiarioEntry[]> => {
  return [...memoryStorage];
};

export const createEntry = async (texto: string): Promise<DiarioEntry> => {
  const sentimiento = analizarEmocion(texto);
  const consejo = generarConsejo(sentimiento);

  const newEntry: DiarioEntry = {
    id: Date.now().toString(),
    fecha: new Date().toISOString(),
    texto,
    sentimiento,
    consejo,
  };

  memoryStorage = [newEntry, ...memoryStorage];

  return newEntry;
};

export const deleteEntry = async (id: string): Promise<boolean> => {
  memoryStorage = memoryStorage.filter((e) => e.id !== id);
  return true;
};
