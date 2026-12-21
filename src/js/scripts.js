const btns = document.querySelectorAll("#teclado-container button");
const operacaoAnterior = document.querySelector("#operacao-anterior");
const valorAtual = document.querySelector("#valor-atual");

btns.forEach((btn) =>
    btn.addEventListener("click", (e) => {
        console.log("Tocou em mim");
    }),
);
