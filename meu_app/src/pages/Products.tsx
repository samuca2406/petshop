type Produto = {
  nome: string;
  preco: string;
};

function Products() {
  const produtos: Produto[] = [
    { nome: '🏀 Brinquedo Interativo', preco: 'R$ 45' },
    { nome: '🥩 Ração Premium 10kg', preco: 'R$ 89' },
    { nome: '🛁 Shampoo Anti-Pulgas', preco: 'R$ 35' },
    { nome: '🦴 Osso Mastigável', preco: 'R$ 25' },
    { nome: '🐶 Coleira Ajustável', preco: 'R$ 40' },
    { nome: '🐱 Caixa de Areia', preco: 'R$ 70' }
  ];

  function handleAddCarrinho(produto: string) {
    alert(`Produto adicionado: ${produto}`);
  }

  return (
    <div className="products">
      <h2>🛒 Nossos Produtos</h2>
      <p>Entrega em todo Brasil! 🚚</p>

      <div className="services-grid">
        {produtos.map((produto, index) => (
          <div key={index} className="service-card">
            <h3>{produto.nome}</h3>
            <p className="preco">{produto.preco}</p>

            <button
              onClick={() => handleAddCarrinho(produto.nome)}
              className="btn-carrinho"
            >
              Adicionar ao Carrinho
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;