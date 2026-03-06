<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora simples</title>
 <script src= "script.js" defer> </script>
<style>
        /* Estilos para deixar a tela bonita e centralizada */
        body { font-family: sans-serif; display: flex; justify-content: center; background-color: #f4f4f4; padding-top: 50px; }
        .caixa { background: white; padding: 20px; border-radius: 10px; box-shadow: 0px 4px 10px rgba(0,0,0,0.1); width: 300px; }
        input, select, button { width: 100%; padding: 10px; margin: 5px 0; border: 1px solid #ccc; border-radius: 5px; }
        button { background-color: #28a745; color: white; cursor: pointer; border: none; font-size: 16px; }
        #resultado { font-weight: bold; color: #333; margin-top: 15px; text-align: center; }
    </style>
</head>

<body>
    <div class="caixa">
    <h2>Calculadora</h2>
    
    <input type="number" id="n1" placeholder="Número 1">
    
    <select id="op">
        <option value="+">Somar (+)</option>
        <option value="-">Subtrair (-)</option>
        <option value="*">Multiplicar (*)</option>
        <option value="/">Dividir (/)</option>
        <option value="%">Resto (%)</option>
        <option value="**">Potência (**)</option>
    </select>

    <input type="number" id="n2" placeholder="Número 2">

    <button onclick="fazerConta()">Calcular</button>

    <div id="resultado">Resultado: -</div>
</div>
    
</body>
</html>
