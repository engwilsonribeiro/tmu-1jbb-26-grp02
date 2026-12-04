const botoes = document.querySelectorAll(".tipo");
const documento = document.querySelector("#documento");
const formulario = document.querySelector("#formCadastro");
const mensagem = document.querySelector("#mensagem");

let tipoConta = "profissional";

// Alternar entre profissional e empresa
botoes.forEach(function(botao) {
    botao.addEventListener("click", function() {

        botoes.forEach(function(item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");
        tipoConta = botao.dataset.tipo;

        if (tipoConta === "empresa") {
            documento.placeholder = "CNPJ";
        } else {
            documento.placeholder = "CPF";
        }

        mensagem.textContent = "";
        mensagem.className = "";
    });
});

// Aceitar apenas números no CPF ou CNPJ
documento.addEventListener("input", function() {
    documento.value = documento.value.replace(/\D/g, "");
});

// Validar formulário
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome");
    const email = document.querySelector("#email");
    const senha = document.querySelector("#senha");
    const termos = document.querySelector("#termos");

    mensagem.textContent = "";
    mensagem.className = "";

    if (nome.value.trim().length < 3) {
        mensagem.textContent = "Digite seu nome completo.";
        mensagem.className = "erro";
        nome.focus();
        return;
    }

    if (!email.validity.valid || email.value.trim() === "") {
        mensagem.textContent = "Digite um e-mail válido.";
        mensagem.className = "erro";
        email.focus();
        return;
    }

    const tamanhoDocumento =
        tipoConta === "empresa" ? 14 : 11;

    if (documento.value.length !== tamanhoDocumento) {
        mensagem.textContent =
            tipoConta === "empresa"
            ? "O CNPJ deve conter 14 números."
            : "O CPF deve conter 11 números.";

        mensagem.className = "erro";
        documento.focus();
        return;
    }

    if (senha.value.length < 8) {
        mensagem.textContent =
            "A senha deve ter pelo menos 8 caracteres.";

        mensagem.className = "erro";
        senha.focus();
        return;
    }

    if (!termos.checked) {
        mensagem.textContent =
            "Aceite os termos para continuar.";

        mensagem.className = "erro";
        termos.focus();
        return;
    }

    mensagem.textContent =
        "Cadastro validado com sucesso!";

    mensagem.className = "sucesso";

    console.log("Tipo de conta:", tipoConta);
    console.log("Nome:", nome.value);
    console.log("Email:", email.value);
});