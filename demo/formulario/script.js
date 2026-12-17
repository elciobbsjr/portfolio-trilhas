const formulario = document.getElementById("registrationForm");

const nome = document.getElementById("fullName");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const telefone = document.getElementById("phone");
const status = document.getElementById("formStatus");

// Exibir mensagem de erro
function mostrarErro(campo, idErro, mensagem) {
    document.getElementById(idErro).textContent = mensagem;
    campo.classList.add("is-invalid");
    campo.setAttribute("aria-invalid", "true");
}

// Remover mensagem de erro
function limparErro(campo, idErro) {
    document.getElementById(idErro).textContent = "";
    campo.classList.remove("is-invalid");
    campo.setAttribute("aria-invalid", "false");
}

// Validar nome completo
function validarNome() {
    const valor = nome.value.trim();
    const regra = /^[\p{L}]+(?:[\s'-]+[\p{L}]+)+$/u;

    if (!regra.test(valor)) {
        mostrarErro(
            nome,
            "erroNome",
            "Insira seu nome completo"
        );
        return false;
    }

    limparErro(nome, "erroNome");
    return true;
}

// Validar e-mail
function validarEmail() {
    const regra = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regra.test(email.value.trim())) {
        mostrarErro(
            email,
            "erroEmail",
            "Insira um e-mail válido"
        );
        return false;
    }

    limparErro(email, "erroEmail");
    return true;
}

// Verificar os dígitos do CPF
function verificarCPF(valor) {
    if (valor.length !== 11 || /^(\d)\1{10}$/.test(valor)) {
        return false;
    }

    for (let tamanho = 9; tamanho <= 10; tamanho++) {
        let soma = 0;

        for (let i = 0; i < tamanho; i++) {
            soma += Number(valor[i]) * (tamanho + 1 - i);
        }

        let digito = (soma * 10) % 11;

        if (digito === 10) {
            digito = 0;
        }

        if (digito !== Number(valor[tamanho])) {
            return false;
        }
    }

    return true;
}

// Validar CPF
function validarCpf() {
    const valor = cpf.value.replace(/\D/g, "");

    if (!verificarCPF(valor)) {
        mostrarErro(
            cpf,
            "erroCpf",
            "Insira um CPF válido"
        );
        return false;
    }

    limparErro(cpf, "erroCpf");
    return true;
}

// Validar telefone
function validarTelefone() {
    const valor = telefone.value.replace(/\D/g, "");

    if (valor.length !== 10 && valor.length !== 11) {
        mostrarErro(
            telefone,
            "erroTelefone",
            "Insira um número de telefone válido"
        );
        return false;
    }

    limparErro(telefone, "erroTelefone");
    return true;
}

// Máscara automática do CPF
cpf.addEventListener("input", function () {
    let valor = cpf.value.replace(/\D/g, "").slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;
});

// Máscara automática do telefone
telefone.addEventListener("input", function () {
    let valor = telefone.value.replace(/\D/g, "").slice(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(
            /^(\d{2})(\d{5})(\d{4})$/,
            "($1) $2-$3"
        );
    } else {
        valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
        valor = valor.replace(/(\d{4})(\d)/, "$1-$2");
    }

    telefone.value = valor;
});

// Remover o resultado anterior ao editar qualquer campo
formulario.addEventListener("input", () => {
    status.textContent = "";
    status.classList.remove("error");
});

// Validar ao sair de cada campo
nome.addEventListener("blur", validarNome);
email.addEventListener("blur", validarEmail);
cpf.addEventListener("blur", validarCpf);
telefone.addEventListener("blur", validarTelefone);

// Validar ao clicar em Fazer inscrição
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nomeValido = validarNome();
    const emailValido = validarEmail();
    const cpfValido = validarCpf();
    const telefoneValido = validarTelefone();

    if (
        nomeValido &&
        emailValido &&
        cpfValido &&
        telefoneValido
    ) {
        status.textContent = "Dados validados com sucesso! Esta é uma demonstração; nenhuma inscrição foi enviada.";
        status.classList.remove("error");
    } else {
        status.textContent = "Revise os campos indicados antes de continuar.";
        status.classList.add("error");
        formulario.querySelector(".is-invalid")?.focus();
    }
});

// Limpar mensagens ao redefinir o formulário
formulario.addEventListener("reset", function () {
    limparErro(nome, "erroNome");
    limparErro(email, "erroEmail");
    limparErro(cpf, "erroCpf");
    limparErro(telefone, "erroTelefone");
    status.textContent = "";
    status.classList.remove("error");
});


