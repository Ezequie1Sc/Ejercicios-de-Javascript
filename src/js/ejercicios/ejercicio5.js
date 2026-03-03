// Ejercicio #5 - Invertir cadena
function invertir(cadena = "") {
    if (!cadena) return "Error: La cadena está vacía";
    let aArreglo = cadena.split("");
    let invertido = aArreglo.reverse();
    return invertido.toString().replaceAll(",", "");
}

window.invertir = invertir;