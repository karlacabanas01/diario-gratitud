const API_URL = import.meta.env.VITE_API_URL;

export interface DiarioEntry {
  id: string;
  fecha: string;
  texto: string;
  sentimiento: string;
  consejo: string;
}

// Función para obtener todas las entradas (GET)
export const getEntries = async (): Promise<DiarioEntry[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al cargar el diario");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// Función para guardar una nueva entrada (POST)
export const createEntry = async (
  text: string
): Promise<DiarioEntry | null> => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) throw new Error("Error al guardar la entrada");
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const deleteEntry = async (id: string): Promise<boolean> => {
  try {
    const response = await fetch(API_URL, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    return response.ok;
  } catch (error) {
    console.error(error);
    return false;
  }
};
