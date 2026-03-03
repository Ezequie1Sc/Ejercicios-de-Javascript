// Ejercicio #1 - Contar caracteres
function conteo(cadena = "Hola Mundo") {
    if (typeof cadena != "string") {
        return "Error: La entrada debe ser una cadena de texto";
    }
    
    if (cadena) {
        return `Cadena: "${cadena}" | Longitud: ${cadena.length}`;
    } else {
        return "La cadena está vacía";
    }
}

// Hacer la función disponible globalmente
window.conteo = conteo;