// Ejercicio #25 - Eliminar duplicados
function eliminarDuplicados(arreglo = undefined) {
    try {
        if (!arreglo) return "Error: No se ingresó el parámetro";
        if (!Array.isArray(arreglo)) return "Error: La entrada debe ser un arreglo";
        
        let sinDuplicados = [];
        for (let i = 0; i < arreglo.length; i++) {
            if (!sinDuplicados.includes(arreglo[i])) {
                sinDuplicados.push(arreglo[i]);
            }
        }
        
        return `Original: [${arreglo.map(v => JSON.stringify(v)).join(', ')}]\nSin duplicados: [${sinDuplicados.map(v => JSON.stringify(v)).join(', ')}]`;
    } catch (error) {
        return error.message;
    }
}

window.eliminarDuplicados = eliminarDuplicados;