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

btns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
        const valor = e.target.innerText;

        if (e.target.classList.contains("numero")) {
            if (valorAtual.innerText === "0") {
                valorAtual.innerHTML = valor;
            } else {
                valorAtual.innerHTML += valor;
            }
        }

        if (e.target.classList.contains("operador") && valor !== "=") {
            // Verifica se tem operação pendente
            if (operacaoAnterior.innerText !== "") {
                const op = operacaoAnterior.innerText.split(" ");
                const numAnterior = parseFloat(op[0]);
                const operador = op[1];
                const numAtual = parseFloat(valorAtual.innerText);

                const resultado = realizarCalculo(
                    numAnterior,
                    operador,
                    numAtual,
                );

                operacaoAnterior.innerText = `${resultado} ${valor}`;
            } else {
                operacaoAnterior.innerText = `${valorAtual.innerText} ${valor}`;
            }

            valorAtual.innerText = "0";
        }
    }),
);

// Corrigir problema do "Erro"
