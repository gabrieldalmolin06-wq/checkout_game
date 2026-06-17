import { useState } from "react";

import useCupom from "../hooks/useCupom";

import "../styles/checkout.css";

function Checkout() {
  const produto = JSON.parse(
    localStorage.getItem("produtoSelecionado")
  );

  const [codigo, setCodigo] = useState("");

  const { mensagem, desconto, validarCupom } = useCupom();

  if (!produto) {
    return <h2>Selecione um produto primeiro.</h2>;
  }

  const total = produto.preco - desconto;

  return (
    <div className="container-checkout">
      <h1>Pagamento</h1>

      <div className="checkout-card">
        <h2>{produto.nome}</h2>

        <p>Preço Original: R$ {produto.preco.toFixed(2)}</p>

        <input
          type="text"
          placeholder="Digite seu cupom"
          value={codigo}
          onChange={(e) => {
            const valor = e.target.value;

            setCodigo(valor);

            validarCupom(valor, produto);
          }}
        />

        <p>{mensagem}</p>

        <h3>Desconto: R$ {desconto.toFixed(2)}</h3>

        <h2>Total: R$ {total.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Checkout;