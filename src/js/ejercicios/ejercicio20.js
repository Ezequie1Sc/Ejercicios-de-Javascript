// Ejercicio #20 - Validar email
function emailValido(email = "") {
    try {
        if (!email) return "Error: No hay ningún Email";
        
        // Patrón para emails
        const patron = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        let valido = patron.test(email);
        
        return valido ? 
            `✅ "${email}" es un email válido` : 
            `❌ "${email}" NO es un email válido`;
    } catch (error) {
        return error.message;
    }
}

window.emailValido = emailValido;ss