const btns = document.querySelectorAll("#teclado-container button");
const operacaoAnterior = document.querySelector("#operacao-anterior");
const valorAtual = document.querySelector("#valor-atual");

// Constante
const MAX_DIGITOS = 10;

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
    const textoLimpo = texto.replaceAll(".", "").replace(",", ".");

    return parseFloat(textoLimpo);
};

const formatarParaExibicao = (valor) => {
    if (valor === "Erro" || valor === undefined) return valor;

    // Limita um número a 8 casas decimais
    const valorArredondado = parseFloat(Number(valor).toFixed(8));

    // Formata no padrão brasileiro
    return valorArredondado.toLocaleString("pt-BR", {
        maximumFractionDigits: 8,
    });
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
        resultado: formatarParaExibicao(resultadoNumerico),
    };
};

const tratarErro = () => {
    valorAtual.innerText = "Erro";
    operacaoAnterior.innerText = "";
    calculoRealizado = false;
};

const formatarDigitacao = (texto) => {
    if (texto === "Erro" || texto === "") return texto;

    const partes = texto.split(",");

    const parteInteiraLimpa = partes[0].replaceAll(".", "");

    if (parteInteiraLimpa === "") return;

    const parteInteiraFormatada = parseInt(
        parteInteiraLimpa,
        10,
    ).toLocaleString("pt-BR");

    if (partes.length > 1) {
        return `${parteInteiraFormatada},${partes[1]}`;
    }

    return parteInteiraFormatada;
};

const removerUltimoDigito = (texto) => {
    return texto.slice(0, -1);
};

const limparVisor = () => {
    valorAtual.innerText = "0";
    operacaoAnterior.innerText = "";
    calculoRealizado = false;
};

const calcularPorcentagem = () => {
    if (valorAtual.innerText === "Erro") return;

    const numAtual = converterParaNumero(valorAtual.innerText);

    // Verifica se não tem operação pendente
    if (operacaoAnterior.innerText === "") {
        const resultadoPorcentagem = numAtual / 100;
        valorAtual.innerText = formatarParaExibicao(resultadoPorcentagem);
        return;
    }

    const partes = operacaoAnterior.innerText.split(" ");
    const numAnterior = converterParaNumero(partes[0]);
    const operador = partes[1];

    let valorPorcentagem = 0;

    if (operador === "+" || operador === "-") {
        valorPorcentagem = (numAnterior * numAtual) / 100;
    } else {
        valorPorcentagem = numAtual / 100;
    }

    valorAtual.innerText = formatarParaExibicao(valorPorcentagem);
};

btns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
        const valor = e.target.innerText;

        if (e.target.classList.contains("numero")) {
            // Limita o número escolhido a 10 casas no máximo
            const quantAlgarismos = valorAtual.innerText
                .replaceAll(".", "")
                .replace(",", "").length;

            if (quantAlgarismos >= MAX_DIGITOS && !calculoRealizado) return;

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
                const novoTexto = valorAtual.innerText + valor;
                valorAtual.innerText = formatarDigitacao(novoTexto);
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

        if (valor === "DEL") {
            if (calculoRealizado || valorAtual.innerText === "") {
                limparVisor();
                return;
            }

            if (valorAtual.innerText.length <= 1) {
                valorAtual.innerText = "0";
                return;
            }

            let novoTexto = removerUltimoDigito(valorAtual.innerText);

            if (novoTexto === "") {
                novoTexto = "0";
            }

            valorAtual.innerText = formatarDigitacao(novoTexto);
        }

        if (valor === "C") {
            limparVisor();
        }

        if (valor === "%") {
            calcularPorcentagem();
        }
    }),
);
