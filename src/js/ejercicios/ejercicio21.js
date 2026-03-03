// Ejercicio #21 - Arreglo al cuadrado
function arregloAlCuadrado(arreglo = undefined) {
    try {
        if (!arreglo) return "Error: No se ha especificado un arreglo";
        if (!Array.isArray(arreglo)) return "Error: La entrada no es un arreglo";
        
        // Verificar que todos sean números
        for (let i = 0; i < arreglo.length; i++) {
            if (typeof arreglo[i] !== "number" || isNaN(arreglo[i])) {
                return `Error: Elemento en posición ${i} no es un número`;
            }
        }
        
        let cuadrados = arreglo.map(num => num * num);
        
        return `Original: [${arreglo}]\nAl cuadrado: [${cuadrados}]`;
    } catch (error) {
        return error.message;
    }
}

window.arregloAlCuadrado = arregloAlCuadrado;