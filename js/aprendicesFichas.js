async function obtenerAprendices(urlFicha) {
    try {
        const response = await fetch(urlFicha, { cache: "no-store" });
        if (!response.ok) throw new Error(`Error de red: ${response.status}`);
        const data = await response.json();
        // Agrupar por aprendiz
        const aprendicesMap = new Map();
        data.forEach(item => {
            const doc = item.NUMERO_DOCUMENTO;
            if (!aprendicesMap.has(doc)) {
                aprendicesMap.set(doc, {
                    NUMERO_DOCUMENTO: doc,
                    TIPO_DOCUMENTO: item.TIPO_DOCUMENTO || '',
                    NOMBRE: item.NOMBRE || '',
                    PRIMER_APELLIDO: item.PRIMER_APELLIDO || '',
                    SEGUNDO_APELLIDO: item.SEGUNDO_APELLIDO || '',
                    ESTADO_APRENDIZ: item.ESTADO_APRENDIZ || '',
                    PROGRAMA: item.PROGRAMA || '',
                    RESULTADOS: []
                });
            }
            aprendicesMap.get(doc).RESULTADOS.push({
                COMPETENCIA: item.COMPETENCIAS || '',
                RESULTADO_DE_APRENDIZAJE: item.RESULTADO_DE_APRENDIZAJE || '',
                JUICIO_EVALUACION: item.JUICIOS_EVALUACION || '',
                FECHA_Y_HORA: item.FECHA_Y_HORA || '',
                INSTRUCTOR_QUE_EVALUO: item.INTRUCTOR_QUE_EVALUO || ''
            });
        });
        return Array.from(aprendicesMap.values());
    } catch (error) {
        console.error("Error al cargar los aprendices:", error);
        alert("No se pudieron cargar los aprendices de esta ficha.");
        return [];
    }
}
window.obtenerAprendices = obtenerAprendices;