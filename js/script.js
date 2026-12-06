/* Validações do formulário *//* Validações do formulário */


// validaçao do telefone
function validarTelefone(telefone) {
    const valor = telefone.replace(/[\s()-]/g, "");

    return /^\d{10,11}$/.test(valor);
}

// validaçao do email
function validarEmail(email) {
    const valor = email.trim();

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}
