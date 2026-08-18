let gradeprodutos = document.getElementById("grade-produtos");
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let geraLoja = () => {
    gradeprodutos.innerHTML = produtosLoja.map((produto) => {
        let { id, nome, descricao, img, preco } = produto
let itemCarrinho = carrinho.find((item) => item.id === id) || {};

        return `
       <div id="produto-${id}" class="item">
            <img src="${img}" alt="${nome}">

            <div class="detalhes">
                <h3>${nome}</h3>

                <div class="preco-quantidade">
                    <h2>R$ ${preco}</h2>

                    <div class="btn-quantidade">
                        <i class="fa-solid fa-minus"></i>

                       <div class="quantidade">
                          ${itemCarrinho.quantidade === undefined ? 0 : itemCarrinho.quantidade}
                       </div>

                        <i class="fa-solid fa-plus"></i>
                    </div>
                </div>

                <a href="detalhes_produto.html" class="btn">VER</a>
            </div>
        </div>
        `;
    }).join("");
}

geraLoja();