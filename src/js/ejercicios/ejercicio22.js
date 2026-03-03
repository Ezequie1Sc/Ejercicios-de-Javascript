// Ejercicio #22 - Mayor y menor
function mayorMenorArreglo(arreglo = undefined) {
    try {
        if (!arreglo) return "Error: No se ha especificado un arreglo";
        if (!Array.isArray(arreglo)) return "Error: La entrada no es un arreglo";
        
        // Verificar que todos sean números
        for (let i = 0; i < arreglo.length; i++) {
            if (typeof arreglo[i] !== "number" || isNaN(arreglo[i])) {
                return `Error: Elemento en posición ${i} no es un número`;
            }
        }
        
        let mayor = Math.max(...arreglo);
        let menor = Math.min(...arreglo);
        
        return `Arreglo: [${arreglo}]\nNúmero mayor: ${mayor}\nNúmero menor: ${menor}`;
    } catch (error) {
        return error.message;
    }
}

window.mayorMenorArreglo = mayorMenorArreglo;