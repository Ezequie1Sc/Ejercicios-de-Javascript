// Ejercicio #4 - Repetir texto
function repetirTexto(cadena = "Hola Mundo", repetir = 3) {
    let resultado = cadena;
    for (let i = 0; i < repetir - 1; i++) {
        resultado += ` ${cadena}`;
    }
    return resultado;
}

window.repetirTexto = repetirTexto;