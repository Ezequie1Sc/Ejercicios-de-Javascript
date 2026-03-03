// Ejercicio #2 - Recortar palabra
function recortarPalabra(cadena = "Hola Mundo", lon = 4) {
    if (typeof cadena != "string") {
        return "Error: La entrada debe ser una cadena";
    }
    return cadena.substring(0, lon);
}

window.recortarPalabra = recortarPalabra;