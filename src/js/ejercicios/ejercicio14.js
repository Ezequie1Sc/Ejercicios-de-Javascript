// Ejercicio #14 - Conversión temperatura
function convertirTemperatura(valor = undefined, unidad = undefined) {
    try {
        if (valor === undefined || unidad === undefined) {
            return "Error: Parámetros requeridos";
        }
        if (typeof valor !== "number" || isNaN(valor)) {
            return "Error: El valor debe ser un número";
        }
        
        switch (unidad.toUpperCase()) {
            case "C":
                let resultadoC = (valor * 9/5) + 32;
                return `${valor}°C = ${resultadoC.toFixed(2)}°F`;
            case "F":
                let resultadoF = (valor - 32) * 5/9;
                return `${valor}°F = ${resultadoF.toFixed(2)}°C`;
            default:
                return "Error: Unidad no válida. Use C o F";
        }
    } catch (error) {
        return error.message;
    }
}

window.convertirTemperatura = convertirTemperatura