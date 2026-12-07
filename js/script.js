/* Validações do formulário */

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

// validaçao do cpf  
function validarCPF(cpf) {
    cpf = cpf.replace(/[.\s-]/g, "");
    if (!/^\d{11}$/.test(cpf)) {
        return false;
    }
    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    for (let t = 9; t <= 10; t++) {
        let soma = 0;
        for (let i = 0; i < t; i++) {
            soma += Number(cpf[i]) * (t + 1 - i);
        }
        const digito = ((soma * 10) % 11) % 10;

        if (digito !== Number(cpf[t])) {
            return false;
        }
    }

    return true;
}

// validaçao da data 
function validarNascimento(nascimento) {
    nascimento = nascimento.trim();
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(nascimento)) {
        return false;
    }

    const [dia, mes, ano] = nascimento.split("/").map(Number);
    const data = new Date(ano, mes - 1, dia);

    if (
        data.getDate() !== dia ||
        data.getMonth() !== mes - 1 ||
        data.getFullYear() !== ano
    ) {
        return false;
    }
    
    return data <= new Date();
}

// mensagem de erro 
function mostrarErro(id, mensagem) {
    const campo = document.getElementById(id);
    const erro = document.getElementById("erro-" + id);

    erro.textContent = mensagem;
    campo.classList.toggle("campo-invalido", mensagem !== "");
}

// validaçao dos termos
function validarTermos() {
    const termos = document.getElementById("termos");

    if (!termos.checked) {
        alert("Você precisa aceitar os termos e a política de privacidade");
        return false;
    }

    return true;
}

// conexao com o formulario
const form = document.querySelector("form");

const campos = [
    { id: "telefone", validar: validarTelefone, erro: "Insira um telefone válido" },
    { id: "email", validar: validarEmail, erro: "Insira um e-mail válido" },
    { id: "cpf", validar: validarCPF, erro: "Insira um CPF válido" },
    { id: "nascimento", validar: validarNascimento, erro: "Insira uma data válida" }
];

function validarCampo(campo) {
    const input = document.getElementById(campo.id);
    const valido = campo.validar(input.value);
    mostrarErro(campo.id, valido ? "" : campo.erro);

    return valido;
}

campos.forEach(campo => {
    document.getElementById(campo.id)
        .addEventListener("input", () => validarCampo(campo));
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const resultados = campos.map(validarCampo);

    if (resultados.every(Boolean) && validarTermos()) {
        alert("Inscrição realizada!");
    }
});
