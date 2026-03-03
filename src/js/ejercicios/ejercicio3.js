// Ejercicio #3 - String a Arreglo
function stringAArreglo(cadena = "Hola Mundo", corte = " ") {
    if (!cadena) return "Cadena vacía";
    return cadena.split(corte);
}

window.stringAArreglo = stringAArreglo;