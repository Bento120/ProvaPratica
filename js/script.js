// script cabeçalho
function carregarCabecalho() {
    const cabecalho = document.getElementById("cabecalho");

    if (cabecalho) {
        cabecalho.innerHTML =
            `<a class="logo" href="index.html"><img id="Logo" src="assets/LogoTechStore.png" width="200" height=" auto" alt="Logo da TechStore"></a>

        <nav>
            <a href="produtos.html"><span class="mdi mdi-package-variant-closed"></span>PRODUTOS</a>
            <a href="sobre-nos.html"><span class="mdi mdi-information-outline"></span>SOBRE NÓS</a>
            <a href="login.html"><span class="mdi mdi-account"></span>MINHA CONTA</a>
        </nav>
        <a href="carrinho.html" class="carrinho"><span class="mdi mdi-cart"></span>
        <div class="textoCarrinho"><b>CARRINHO</b><span id="itensCarrinho"></span></div></a>`;
    }
}
carregarCabecalho();

// script rodapé
function carregarRodape() {
    const rodape = document.getElementById("rodape");

    if ("rodape") {
        rodape.innerHTML =
            `<img src="assets/LogoTechStore.png" width="200" height="auto">
        <p>TechStore é uma empresa fictícia com intuito de aprendizagem e estudo em desinvovimentos de sites/sistemas. Não pussue nenhum fim lucrativo.<br>© <span id="ano"></span> TechStore — Todos os direitos reservados.</p>`;
    }
}
carregarRodape();

const ano = new Date().getFullYear();
document.getElementById("ano").textContent = ano;
carregarRodape();

// Script Carrinho
let itensCarrinho = Number(localStorage.getItem("itensCarrinho"));

function addProdutosCarrinho() {
    itensCarrinho++;
    localStorage.setItem("itensCarrinho", itensCarrinho);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    document.getElementById("itensCarrinho").textContent = itensCarrinho + " Produtos";
}
atualizarCarrinho();

// Script login
function voltarLogin() {
    document.getElementById("login").style.display = "block";
    document.getElementById("recuperacao").style.display = "none";
}

function sublinhadoRecuperarSenhaEscuro() {
    document.getElementById("recuperarSenha").style.textDecorationColor = "rgb(0, 120, 245)";
}

function sublinhadoRecuperarSenhaClaro() {
    document.getElementById("recuperarSenha").style.textDecorationColor = "rgb(120, 180, 245)";
}

function recuperarSenha() {
    document.getElementById("login").style.display = "none";
    document.getElementById("recuperacao").style.display = "block";
}

function emailRecuperacao() {
    document.getElementById("status-recuperacao").textContent = "O envio de e-mails ainda não está disponível.";
}

const emailRec = document.getElementById("email-login");

if (emailRec) {
    emailRec.addEventListener("invalid", function () {
        if (emailRec.validity.valueMissing) {
            emailRec.setCustomValidity("Preencha este campo.");
        } else {
            emailRec.setCustomValidity("Insira um e-mail válido.");
        }
    });

    emailRec.addEventListener("input", function () {
        emailRec.setCustomValidity("");
    });
}

// Script produtos
const produtos = [
    { id: 1, nome: "Monitor 120Hz LG", preco: "R$ 299", imagem: "assets/monitor.jpg", descricao: "Monitor LG com taxa de atualização de 120 Hz." },
    { id: 2, nome: "Teclado Gamer Logitech", preco: "R$ 199", imagem: "assets/teclado.jpg", descricao: "Teclado gamer Logitech." },
    { id: 3, nome: "Mouse sem Fio", preco: "R$ 99", imagem: "assets/mouse.jpg", descricao: "Mouse sem fio." },
    { id: 4, nome: "Placa de Vídeo RTX 5090 Nvidia", preco: "R$ 3.999", imagem: "assets/rtx5090.jpg", descricao: "Placa de vídeo Nvidia RTX 5090." },
    { id: 5, nome: "Processador Intel Core i9-14900k", preco: "R$ 1.999", imagem: "assets/i9.jpg", descricao: "Processador Intel Core i9-14900k." },
    { id: 6, nome: "Pente DDR5 memória RAM 16GB", preco: "R$ 99.999", imagem: "assets/MemoriaRam.jpg", descricao: "Módulo de memória RAM DDR5 de 16 GB." }
];

function carregarProduto() {
    const nomeProduto = document.getElementById("nomeProduto");

    if (!nomeProduto) return;

    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("id"));
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        nomeProduto.textContent = "Produto não encontrado";
        document.querySelector(".botaoaddcarrinho").hidden = true;
    }
    else {
        nomeProduto.textContent = produto.nome;
        document.getElementById("precoProduto").textContent = produto.preco;
        document.getElementById("descricaoProduto").textContent = produto.descricao;

        const imagemProduto = document.getElementById("imagemProduto");
        imagemProduto.src = produto.imagem;
        imagemProduto.alt = produto.nome;
    }
}

carregarProduto();

function focarProduto(produto) {
    produto.insertAdjacentHTML("beforeend",
    `<span class="mdi mdi-heart-outline coracao"></span>`);
}

function desfocarProduto(produto) {
    produto.querySelector(".coracao")?.remove();
}
