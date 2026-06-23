/* ===========================
   PEGANDO OS ELEMENTOS DA PÁGINA
   Aqui eu guardo em variáveis os elementos que vou usar,
   assim não preciso buscar eles toda hora
=========================== */
const botaoMenu = document.getElementById("botao-menu");
const menuNav = document.getElementById("menu-nav");
const botaoTema = document.getElementById("botao-tema");
const corpoDaPagina = document.body;
const formulario = document.getElementById("formulario-contato");
const respostaFormulario = document.getElementById("resposta-formulario");


/* ===========================
   MENU RESPONSIVO (ABRIR/FECHAR NO CELULAR)
=========================== */
botaoMenu.addEventListener("click", function () {
    // a classe "menu-aberto" é quem controla se o menu aparece ou não (ver o CSS)
    menuNav.classList.toggle("menu-aberto");
});

// fecha o menu automaticamente quando o usuário clica em algum link
// (melhora a experiência no celular)
const linksDoMenu = menuNav.querySelectorAll("a");
linksDoMenu.forEach(function (link) {
    link.addEventListener("click", function () {
        menuNav.classList.remove("menu-aberto");
    });
});


/* ===========================
   TEMA CLARO / ESCURO
=========================== */
botaoTema.addEventListener("click", function () {
    // alterna a classe "tema-escuro" no body
    corpoDaPagina.classList.toggle("tema-escuro");

    // troca o texto do botão dependendo do tema atual
    if (corpoDaPagina.classList.contains("tema-escuro")) {
        botaoTema.textContent = "☀️ Modo claro";
    } else {
        botaoTema.textContent = "🌙 Modo escuro";
    }
});


/* ===========================
   VALIDAÇÃO DO FORMULÁRIO DE CONTATO
=========================== */
formulario.addEventListener("submit", function (evento) {

    // impede o formulário de recarregar a página, já que é só simulação
    evento.preventDefault();

    // pega o valor digitado em cada campo, removendo espaços extras
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // verifica se algum campo está vazio
    if (nome === "" || email === "" || mensagem === "") {
        mostrarResposta("Por favor, preencha todos os campos.", "erro");
        return;
    }

    // verifica se o e-mail tem um formato válido (algo@algo.algo)
    const formatoEmailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmailValido.test(email)) {
        mostrarResposta("Digite um e-mail válido.", "erro");
        return;
    }

    // se passou em todas as validações, simula o envio
    mostrarResposta("Mensagem enviada com sucesso!", "sucesso");

    // limpa os campos do formulário
    formulario.reset();
});


/* ===========================
   FUNÇÃO PARA MOSTRAR MENSAGEM DE ERRO OU SUCESSO
   Recebe o texto da mensagem e o tipo ("erro" ou "sucesso")
=========================== */
function mostrarResposta(texto, tipo) {
    respostaFormulario.textContent = texto;

    // remove classes antigas e aplica a classe certa de acordo com o tipo
    respostaFormulario.classList.remove("mensagem-sucesso", "mensagem-erro");

    if (tipo === "sucesso") {
        respostaFormulario.classList.add("mensagem-sucesso");
    } else {
        respostaFormulario.classList.add("mensagem-erro");
    }
}
