function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);
    let imc = peso / (altura * altura);
      document.getElementById("resultado").innerText = "Seu IMC é: " + imc.toFixed(2);

}
// Comentário de uma linha