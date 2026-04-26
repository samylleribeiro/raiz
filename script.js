function CalcularRaiz() {
    // 1. Pegar os valores que o usuário digitou
    let numRaiz = parseFloat(document.getElementById('numRaiz').value);
    let resultado = document.getElementById('resultado');

    // 2. Verificar se os campos não estão vazios
    if (isNaN(numRaiz)){
        resultado.innerText = "Por favor, digite o número para extrair a raiz! ❌";
        resultado.style.color = "red";
        return;
    }
    if (numRaiz < 0) {
        resultado.innerText = "Não existe raiz de número negativo! ❌";
        resultado.style.color = "red";
        return;
    }
    // 3. calcular a raiz
    let resultadoRaiz = Math.sqrt(numRaiz);
     resultado.style.color = "blue";
    // 5. Mostrar o valor na tela
   resultado.innerHTML = `&radic;${numRaiz} é igual ${resultadoRaiz.toFixed(2)}`;
  }
    function LimparCampos() {
    // Limpa os valores dos inputs
    document.getElementById('numRaiz').value = "";
    // Limpa o texto do resultado 
    document.getElementById('resultado').innerText = "";
    document.getElementById('resultado').style.color = "black";
}
