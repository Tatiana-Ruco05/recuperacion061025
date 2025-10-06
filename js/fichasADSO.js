async function obtenerFichas() {
    const url = "https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/JUICIOS_ADSO.json";
    try {
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) throw new Error(`Error al cargar las fichas: ${response.status}`);
        const data = await response.json();
        console.log('Datos de fichas:', data); // Depuración
        return data.fichas || [];
    } catch (error) {
        console.error("Error en obtenerFichas:", error);
        alert("No se pudieron cargar las fichas. Verifica la conexión o la URL.");
        return [];
    }
}
window.obtenerFichas = obtenerFichas;