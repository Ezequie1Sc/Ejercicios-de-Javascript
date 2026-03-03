// Ejercicio #19 - Validar nombre
function nombreValido(cadena = undefined) {
    try {
        if (cadena === undefined) return "Error: Parámetro no especificado";
        if (typeof cadena !== "string") return "Error: Se espera un string";

        let texto = cadena.trim();
        if (texto.length === 0) return "Error: El nombre está vacío";

        // Solo letras (incluye acentos y ñ) y espacios internos
        const patron = /^[A-Za-záéíóúüñÁÉÍÓÚÜÑ]+(?:\s[A-Za-záéíóúüñÁÉÍÓÚÜÑ]+)*$/;

        return patron.test(texto)
            ? `✅ "${cadena}" es un nombre válido`
            : `❌ "${cadena}" NO es válido (solo letras y espacios entre palabras)`;

    } catch (error) {
        return error.message;
    }
}

window.nombreValido = nombreValido;