// script para carregar o cabeçalho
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
        <div class="textoCarrinho"><b>CARRINHO</b><span id="QuantItensCarrinho"></span></div></a>`;
    }
}

// script  para carregar o rodapé
function carregarRodape() {

    const rodape = document.getElementById("rodape");

    if (rodape) {
        rodape.innerHTML =
            `<img src="assets/LogoTechStore.png" width="200" height="auto">
            <p>TechStore é um projeto desenvolvido exclusivamente para fins acadêmicos e educacionais, sem finalidade comercial ou lucrativa.<br>© ${new Date().getFullYear()} TechStore — Todos os direitos reservados.</p>`;
        
    }
}


// Script Carrinho
let itensCarrinho = JSON.parse(localStorage.getItem("itensCarrinho")) || [];

if (!Array.isArray(itensCarrinho)) {
    itensCarrinho = [];
}

function addProdutosCarrinho() {
    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("id"));
    const produto = produtos.find(p => p.id === id);

    if (produto) {
        itensCarrinho.push(id);

        localStorage.setItem("itensCarrinho", JSON.stringify(itensCarrinho));

        atualizarCarrinho();
    }
}

function atualizarCarrinho() {
    const quantidade = document.getElementById("QuantItensCarrinho");

    if (quantidade) {
        quantidade.textContent = itensCarrinho.length + " Produtos";
    }
}

function mostrarCarrinho() {
    const lista = document.getElementById("listaCarrinho");

    if (!lista) return;

    lista.innerHTML = "";

    if (itensCarrinho.length === 0) {
        lista.textContent = "Seu carrinho está vazio.";
        return;
    }

    itensCarrinho.forEach(function(id) {
        const produto = produtos.find(p => p.id === id);

        if (produto) {
            lista.insertAdjacentHTML("beforeend", `
                <div class="produtoCarrinho">
                    <img src="${produto.imagem}" alt="${produto.nome}">
                    <h2>${produto.nome}</h2>
                    <p class="precoProduto">${produto.preco}</p>
                    <buton class="removerProdutoCarrinho" onclick="removerProdutoCarrinho(${produto.id})">Remover Item</buton>
                </div>
            `);
        }
    });
}

function removerProdutoCarrinho(id){
    const produto = itensCarrinho.indexOf(id);
    
    if (produto === -1) return;

    itensCarrinho.splice(produto,1);
    localStorage.setItem("itensCarrinho", JSON.stringify(itensCarrinho));

    atualizarCarrinho();
    mostrarCarrinho();
    
}


// Script login
function voltarLogin() {
    document.getElementById("login").style.display = "block";
    document.getElementById("recuperacao").style.display = "none";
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
    { id: 2, nome: "Teclado Full-size Logitech", preco: "R$ 199", imagem: "assets/teclado.jpg", descricao: "Teclado de membrana 100% Logitech." },
    { id: 3, nome: "Mouse sem Fio", preco: "R$ 99", imagem: "assets/mouse.jpg", descricao: "Mouse sem fio." },
    { id: 4, nome: "Placa de Vídeo RTX 5090 Nvidia", preco: "R$ 4.999", imagem: "assets/rtx5090.jpg", descricao: "Placa de vídeo Nvidia RTX 5090." },
    { id: 5, nome: "Processador Intel Core i9-14900k", preco: "R$ 1.999", imagem: "assets/i9.jpg", descricao: "Processador Intel Core i9-14900k." },
    { id: 6, nome: "Pente RAM DDR5 64 GB", preco: "R$ 99.999", imagem: "assets/MemoriaRam.jpg", descricao: "Módulo de memória RAM DDR5 de 64 GB." }
];

function carregarProdutos() {
    const listaProdutos = document.getElementById("produtos");
    if (!listaProdutos) return;

    produtos.forEach(function (produto) {
        const link = document.createElement("a");
        link.href = `produto.html?id=${produto.id}`;
        link.className = "produto";

        const imagem = document.createElement("img");
        imagem.className = "imgProduto"
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const nome =  document.createElement("h2");
        nome.className = "nomeProduto";
        nome.textContent = produto.nome

        const preco = document.createElement("p");
        preco.className = "precoProduto";
        preco.textContent = produto.preco;

        link.append(imagem, nome, preco);
        listaProdutos.appendChild(link);
    });
}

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

// Carregar funções
carregarCabecalho();
carregarRodape();
atualizarCarrinho();
mostrarCarrinho();
carregarProdutos();
carregarProduto();