// Ejercicio #24 - Ordenar ascendente/descendente
function arregloAscDesc(arreglo = undefined) {
    try {
        if (!arreglo) return "Error: No se ingresó el parámetro";
        if (!Array.isArray(arreglo)) return "Error: La entrada debe ser un arreglo";
        
        // Verificar que todos sean números
        for (let i = 0; i < arreglo.length; i++) {
            if (typeof arreglo[i] !== "number" || isNaN(arreglo[i])) {
                return `Error: Elemento en posición ${i} no es un número`;
            }
        }
        
        let ascendente = [...arreglo].sort((a, b) => a - b);
        let descendente = [...ascendente].reverse();
        
        return `Original: [${arreglo}]\nAscendente: [${ascendente}]\nDescendente: [${descendente}]`;
    } catch (error) {
        return error.message;
    }
}

window.arregloAscDesc = arregloAscDesc;