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

const extrairParametros = () => {
    const op = operacaoAnterior.innerText.split(" ");
    const numAnterior = parseFloat(op[0]);
    const operador = op[1];
    const numAtual = parseFloat(valorAtual.innerText);

    const resultado = realizarCalculo(numAnterior, operador, numAtual);

    return { numAnterior, operador, numAtual, resultado };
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
            if (
                valorAtual.innerText === "0" ||
                valorAtual.innerText === "Erro"
            ) {
                valorAtual.innerHTML = valor;

                if (calculoRealizado) {
                    operacaoAnterior.innerText = "";
                }

                calculoRealizado = false; // Reseta a variável
            } else {
                valorAtual.innerHTML += valor;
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
