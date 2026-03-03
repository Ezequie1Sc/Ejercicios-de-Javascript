// Ejercicio #8 - Eliminar patrón
function eliminarPatron(cadena = "", patron = "") {
    if (typeof cadena != "string" || typeof patron != "string") {
        return "Error: Se espera un tipo string";
    }
    if (!cadena) return "Error: La cadena está vacía";
    if (!patron) return "Error: No hay patrón especificado";
    
    return cadena.replaceAll(patron, "");
}

window.eliminarPatron = eliminarPatron;