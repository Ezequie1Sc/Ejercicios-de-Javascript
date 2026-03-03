// Ejercicio #26 - Promedio de arreglo
function promedioArreglo(arreglo = undefined) {
    try {
        if (!arreglo) return "Error: No se ingresó el parámetro";
        if (!Array.isArray(arreglo)) return "Error: La entrada debe ser un arreglo";
        
        // Verificar que todos sean números
        for (let i = 0; i < arreglo.length; i++) {
            if (typeof arreglo[i] !== "number" || isNaN(arreglo[i])) {
                return `Error: Elemento en posición ${i} no es un número`;
            }
        }
        
        if (arreglo.length === 0) return "Error: Arreglo vacío";
        
        let suma = arreglo.reduce((acc, val) => acc + val, 0);
        let promedio = suma / arreglo.length;
        
        return `Arreglo: [${arreglo}]\nSuma: ${suma}\nPromedio: ${promedio.toFixed(2)}`;
    } catch (error) {
        return error.message;
    }
}

window.promedioArreglo = promedioArreglo;