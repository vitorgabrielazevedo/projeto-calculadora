const btns = document.querySelectorAll("#teclado-container button");
const operacaoAnterior = document.querySelector("#operacao-anterior");
const valorAtual = document.querySelector("#valor-atual");

// Variável de estado
let calculoRealizado = false;

const realizarCalculo = (n1, op, n2) => {
    switch (op) {
        case "+":
            return n1 + n2;
        case "-":
            return n1 - n2;
        case "x":
            return n1 * n2;
        case "/":
            return n2 !== 0 ? n1 / n2 : "Erro";
        default:
            return n2;
    }
};

const converterParaNumero = (texto) => {
    return parseFloat(texto.replace(",", "."));
};

const formatarParaVirgula = (valor) => {
    if (valor === "Erro" || valor === undefined) return valor;

    // Limita um número a 8 casas decimais
    const valorArredondado = parseFloat(Number(valor).toFixed(8));

    return valorArredondado.toString().replace(".", ",");
};

const extrairParametros = () => {
    const op = operacaoAnterior.innerText.split(" ");
    const numAnterior = converterParaNumero(op[0]);
    const operador = op[1];
    const numAtual = converterParaNumero(valorAtual.innerText);

    const resultadoNumerico = realizarCalculo(numAnterior, operador, numAtual);

    return {
        numAnterior: op[0],
        operador,
        numAtual: valorAtual.innerText,
        resultado: formatarParaVirgula(resultadoNumerico),
    };
};

const tratarErro = () => {
    valorAtual.innerText = "Erro";
    operacaoAnterior.innerText = "";
    calculoRealizado = false;
};

btns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
        const valor = e.target.innerText;

        if (e.target.classList.contains("numero")) {
            // Verifica se o valor é "."
            if (valor === ",") {
                // Se veio de "=", limpa a conta anterior e inicia com "0,"
                if (calculoRealizado) {
                    valorAtual.innerText = "0,";
                    operacaoAnterior.innerText = "";
                    calculoRealizado = false;
                    return;
                }

                // Verifica se o número já tem ","
                if (valorAtual.innerText.includes(",")) return;

                if (
                    valorAtual.innerText === "0" ||
                    valorAtual.innerText === "," ||
                    valorAtual.innerText === "Erro"
                ) {
                    valorAtual.innerText = "0,";
                } else {
                    valorAtual.innerText += ",";
                }

                return; // Para o código abaixo não ser executado
            }

            if (
                valorAtual.innerText === "0" ||
                valorAtual.innerText === "Erro" ||
                calculoRealizado
            ) {
                valorAtual.innerText = valor;

                if (calculoRealizado) {
                    operacaoAnterior.innerText = "";
                }

                calculoRealizado = false; // Reseta a variável
            } else {
                valorAtual.innerText += valor;
            }
        }

        if (e.target.classList.contains("operador") && valor !== "=") {
            // Verifica se tem operação pendente
            if (operacaoAnterior.innerText !== "" && !calculoRealizado) {
                const { resultado } = extrairParametros();

                if (resultado === "Erro") {
                    tratarErro();
                    return; // Para a execução para não continuar a conta
                }

                operacaoAnterior.innerText = `${resultado} ${valor}`;
            } else {
                operacaoAnterior.innerText = `${valorAtual.innerText} ${valor}`;
            }

            valorAtual.innerText = "0";
            calculoRealizado = false; // Reseta a variável
        }

        if (valor === "=") {
            if (
                operacaoAnterior.innerText !== "" &&
                valorAtual.innerText !== "" &&
                !calculoRealizado
            ) {
                const { numAnterior, operador, numAtual, resultado } =
                    extrairParametros();

                if (resultado === "Erro") {
                    tratarErro();
                    return;
                }

                operacaoAnterior.innerText = `${numAnterior} ${operador} ${numAtual}`;
                valorAtual.innerText = resultado;
                calculoRealizado = true; // Conta finalizada
            }
        }
    }),
);
