import { useState } from "react";
import api from "../services/api";

function useCupom() {
  const [mensagem, setMensagem] = useState("");
  const [desconto, setDesconto] = useState(0);

  async function validarCupom(codigo, produto) {
    if (!codigo) {
      setMensagem("");
      setDesconto(0);
      return;
    }

    try {
      const resposta = await api.get("/cupons");

      const cupom = resposta.data.find(
        (item) => item.codigo.toUpperCase() === codigo.toUpperCase()
      );

      if (!cupom) {
        setMensagem("Cupom não encontrado.");
        setDesconto(0);
        return;
      }

      if (!cupom.ativo) {
        setMensagem("Cupom inativo.");
        setDesconto(0);
        return;
      }

      if (cupom.categoria_valida !== produto.categoria) {
        setMensagem("Cupom não é válido para este produto.");
        setDesconto(0);
        return;
      }

      const valorDesconto =
        (produto.preco * cupom.desconto_porcentagem) / 100;

      setDesconto(valorDesconto);

      setMensagem(
        `Cupom aplicado! ${cupom.desconto_porcentagem}% de desconto.`
      );
    } catch (error) {
      console.log(error);
    }
  }

  return {
    mensagem,
    desconto,
    validarCupom,
  };
}

export default useCupom;