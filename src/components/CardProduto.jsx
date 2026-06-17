import "../styles/cardProduto.css";

function CardProduto({ produto, onSelecionar }) {
  return (
    <div className="card-produto">
      <h3>{produto.nome}</h3>

      <p>{produto.descricao}</p>

      <p>
        <strong>Categoria:</strong> {produto.categoria}
      </p>

      <p>
        <strong>Preço:</strong> R$ {produto.preco.toFixed(2)}
      </p>

      <button onClick={() => onSelecionar(produto)}>
        Selecionar
      </button>
    </div>
  );
}

export default CardProduto;