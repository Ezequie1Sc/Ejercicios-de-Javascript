// Ejercicio #18 - Vocales y consonantes
function contarVocalesConsonantes(str = "") {
    if (!str) return "Error: No se ingresó texto";
    if (typeof str !== "string") return "Error: Parámetro inválido";
    
    let contVocales = 0;
    let contConsonantes = 0;
    let cadena = str.toLowerCase().replace(/\s/g, "");
    
    const vocales = "aeiouáéíóúü";
    
    for (let i = 0; i < cadena.length; i++) {
        let caracter = cadena[i];
        if (/[a-záéíóúüñ]/.test(caracter)) {
            if (vocales.includes(caracter)) {
                contVocales++;
            } else {
                contConsonantes++;
            }
        }
    }
    
    return `Texto: "${str}"\nVocales: ${contVocales}\nConsonantes: ${contConsonantes}\nTotal letras: ${contVocales + contConsonantes}`;
}

window.contarVocalesConsonantes = contarVocalesConsonantes;