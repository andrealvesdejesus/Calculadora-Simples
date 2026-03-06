function fazerConta() {
        // 1. Pega os valores da tela e transforma em números
        let num1 = parseFloat(document.getElementById("n1").value);
        let num2 = parseFloat(document.getElementById("n2").value);
        let operacao = document.getElementById("op").value;
        let tela = document.getElementById("resultado");

        // 2. Verifica se o usuário esqueceu de digitar algum número.
        if (isNaN(num1) || isNaN(num2)) {
            tela.innerText = "⚠️ Digite os dois números!";
            return;
        }

        let conta;

        // 3. Verifica qual operação foi escolhida e faz o cálculo.
        if (operacao == "+") { conta = num1 + num2; }
        else if (operacao == "-") { conta = num1 - num2; }
        else if (operacao == "*") { conta = num1 * num2; }
        else if (operacao == "/") { conta = num1 / num2; }
        else if (operacao == "%") { conta = num1 % num2; }
        else if (operacao == "**") { conta = num1 ** num2; }

        // 4. Mostra o resultado final na tela.
        tela.innerText = "Resultado: " + conta;
