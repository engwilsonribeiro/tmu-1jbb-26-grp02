
const loginForm = document.getElementById("loginForm");

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const feedback = document.getElementById("feedback");

const forgotLink = document.getElementById("forgotLink");

const magicButton = document.getElementById("magicButton");


// MOSTRAR E OCULTAR SENHA

togglePassword.addEventListener("click", () => {

    const showing = passwordInput.type === "text";

    passwordInput.type = showing ? "password" : "text";

    togglePassword.setAttribute(
        "aria-label",
        showing ? "Mostrar senha" : "Ocultar senha"
    );

});


// BOTÃO ENTRAR

loginForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!loginForm.checkValidity()) {

        loginForm.reportValidity();

        return;

    }

    feedback.textContent =
        "Dados preenchidos! Conecte este formulário ao sistema de login.";

});


// RECUPERAR SENHA

forgotLink.addEventListener("click", (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {

        feedback.textContent =
            "Digite seu email para receber as instruções de recuperação.";

        document.getElementById("email").focus();

        return;

    }

    feedback.textContent =
        "Se este email estiver cadastrado, você receberá instruções para redefinir a senha.";

});


// EMAIL MÁGICO

magicButton.addEventListener("click", () => {

    const email = document.getElementById("email").value.trim();

    if (!email) {

        feedback.textContent =
            "Digite seu email para solicitar o acesso por email mágico.";

        document.getElementById("email").focus();

        return;

    }

    feedback.textContent =
        "Solicitação de email mágico preparada. Conecte este botão ao serviço de autenticação.";

});
