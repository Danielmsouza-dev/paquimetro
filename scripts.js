class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcularTempo() {
    if (this.valor < 1.00) {
      return { erro: "Valor insuficiente. Mínimo R$ 1,00." };
    }

    let tempo = 0;
    let troco = 0;

    if (this.valor >= 3.00) {
      tempo = 120;
      troco = this.valor - 3.00;
    } else if (this.valor >= 1.75) {
      tempo = 60;
      troco = this.valor - 1.75;
    } else if (this.valor >= 1.00) {
      tempo = 30;
      troco = this.valor - 1.00;
    }

    return {
      tempo: tempo,
      troco: troco
    };
  }
}

// Interação com a interface
document.getElementById("calcular").addEventListener("click", () => {
  const valorInput = parseFloat(document.getElementById("valor").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(valorInput)) {
    resultadoDiv.innerHTML = "Digite um valor válido.";
    return;
  }

  const parquimetro = new Parquimetro(valorInput);
  const resultado = parquimetro.calcularTempo();

  if (resultado.erro) {
    resultadoDiv.innerHTML = resultado.erro;
  } else {
    resultadoDiv.innerHTML = `
      Tempo: ${resultado.tempo} minutos <br>
      Troco: R$ ${resultado.troco.toFixed(2)}
    `;
  }
});