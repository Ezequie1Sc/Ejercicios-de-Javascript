// Ejercicio #23 - Pares e impares
function arregloParesImpares(arreglo = undefined) {
    try {
        if (!arreglo) return "Error: No se ingresó ningún arreglo";
        if (!Array.isArray(arreglo)) return "Error: La entrada debe ser un arreglo";
        
        // Verificar que todos sean números
        for (let i = 0; i < arreglo.length; i++) {
            if (typeof arreglo[i] !== "number" || isNaN(arreglo[i])) {
                return `Error: Elemento en posición ${i} no es un número`;
            }
        }
        
        const pares = arreglo.filter(n => n % 2 === 0);
        const impares = arreglo.filter(n => n % 2 !== 0);
        
        return `Arreglo original: [${arreglo}]\nNúmeros pares: [${pares}]\nNúmeros impares: [${impares}]`;
    } catch (error) {
        return error.message;
    }
}

window.arregloParesImpares = arregloParesImpares;