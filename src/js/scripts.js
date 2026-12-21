const btns = document.querySelectorAll("#teclado-container button");
const operacaoAnterior = document.querySelector("#operacao-anterior");
const valorAtual = document.querySelector("#valor-atual");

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

btns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
        const valor = e.target.innerText;

        if (e.target.classList.contains("numero")) {
            if (
                valorAtual.innerText === "0" ||
                valorAtual.innerText === "Erro"
            ) {
                valorAtual.innerHTML = valor;
            } else {
                valorAtual.innerHTML += valor;
            }
        }

        if (e.target.classList.contains("operador") && valor !== "=") {
            // Verifica se tem operação pendente
            if (operacaoAnterior.innerText !== "") {
                const { resultado } = extrairParametros();

                if (resultado === "Erro") {
                    valorAtual.innerText = "Erro";
                    operacaoAnterior.innerText = "";
                    return; // Para a execução para não continuar a conta
                }

                operacaoAnterior.innerText = `${resultado} ${valor}`;
            } else {
                operacaoAnterior.innerText = `${valorAtual.innerText} ${valor}`;
            }

            valorAtual.innerText = "0";
        }
    }),
);
