import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import CardProduto from "../components/CardProduto";

import "../styles/produtos.css";

function Produtos() {
  const [produtos, setProdutos] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    buscarProdutos();
  }, []);

  async function buscarProdutos() {
    try {
      const resposta = await api.get("/produtos");
      setProdutos(resposta.data);
    } catch (erro) {
      console.log(erro);
    }
  }

  function selecionarProduto(produto) {
    localStorage.setItem(
      "produtoSelecionado",
      JSON.stringify(produto)
    );

    navigate("/checkout");
  }

  return (
    <div className="container-produtos">
      <h1>Checkout Gamificado</h1>

      <div className="lista-produtos">
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            produto={produto}
            onSelecionar={selecionarProduto}
          />
        ))}
      </div>
    </div>
  );
}

export default Produtos;