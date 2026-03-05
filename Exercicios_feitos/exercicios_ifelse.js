/*
===========================================================
Exercícios Práticos - If/Else
===========================================================
*/

// 1. Crie uma variável idade. Se idade >= 18 exiba "Maior de idade", senão "Menor de idade".
var idade = 45;
if (idade >= 18) {
  console.log("Maior de idade");
} else {
    console.log("menor de idade");
}


// 2. Crie uma variável hora. Se hora < 12 → "Bom dia", senão → "Boa tarde".
const hora = 1;
if (hora < 12) {
  console.log("Bom dia");
} else {
  console.log("Boa tarde");
}

// 3. Crie uma variável nota. Se >= 7 → "Aprovado", senão → "Reprovado".
var nota =6;
if (nota>=7)
    console.log("Aprovado");
else
    console.log("Reprovado");   
 

// 4. Crie uma variável temperatura. Se >= 30 → "Quente", se >= 20 → "Agradável", senão → "Frio".
var temperatura = 15;
if (temperatura >=30)
    console.log("Quente");
else if (temperatura >=20)
    console.log("Agradável");
else
    console.log("Frio");



// 5. Verifique se um número é par ou ímpar.
var numero = 9;
if (numero % 2 === 0)
   console.log("par");
else
    console.log("impar")   


// 6. Crie duas variáveis usuario e senha. Verifique se usuario == "admin" e senha == "1234".
const usuário = "administrador";
const senha = "1234";
if (usuário === "administrador" && senha ==="1234"){console.registro("acesso permitido");
} else {
    console.registro("acesso negado") 
    }



// 7. Crie uma condição que só exiba mensagem se uma variável ativo == true.
 const ativo = true;
    if (ativo) {
        console.log("Usuário ativo");
    } else {
        console.log("Usuário inativo");
    }

// 8. Crie um programa que verifique se ano é bissexto (divisível por 4 e não por 100, ou divisível por 400).
 // 8. Crie um programa que verifique se ano é bissexto (divisível por 4 e não por 100, ou divisível por 400).
const ano = 2023;

if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
  console.log("Ano bissexto");
} else {
  console.log("Ano não é bissexto");
}
// 9. Peça para o aluno prever o resultado:
// let x = 5;
// if (x > 10) { console.log("Maior que 10"); }
// else if (x > 3) { console.log("Maior que 3"); }
// else { console.log("Outro caso"); }
const nota1 = 5
const nota2 = 7
const nota3 = 9

function calculaMidia (x,e,por){
    return (x + e + por) /3
}

// 10. Crie um programa que receba 3 notas e calcule a média.
// Se média >= 7 → "Aprovado"
// Se média >= 5 → "Recuperação"
// Senão → "Reprovado".
 /**
 * Recebe 3 notas, calcula a média e retorna o status do aluno.
 * @param {number} nota1 - Primeira nota.
 * @param {number} nota2 - Segunda nota.
 * @param {number} nota3 - Terceira nota.
 * @returns {string} O status final do aluno.
 */
function verificarStatus(nota1, nota2, nota3) {
  const media = (nota1 + nota2 + nota3) / 3;

  if (media >= 7) {
    return "Aprovado";
  } else if (media >= 5) {
    return "Recuperação";
  } else {
    return "Reprovado";
  }
}

// Exemplos de uso com diferentes notas:

// Exemplo 1: Aluno Aprovado
const statusAluno1 = verificarStatus(8.0, 7.5, 9.0);
console.log(`Status do Aluno 1: ${statusAluno1}`); // Saída: Status do Aluno 1: Aprovado

// Exemplo 2: Aluno em Recuperação
const statusAluno2 = verificarStatus(6.0, 5.5, 4.0);
console.log(`Status do Aluno 2: ${statusAluno2}`); // Saída: Status do Aluno 2: Recuperação

// Exemplo 3: Aluno Reprovado
const statusAluno3 = verificarStatus(3.0, 4.5, 4.0);
console.log(`Status do Aluno 3: ${statusAluno3}`); // Saída: Status do Aluno 3: Reprovado