const thinkingButton = document.getElementById("thinkingButton");
const thinkingMessage = document.getElementById("thinkingMessage");

const messages = [
  "Pensar demais pode cancelar o rolê por falta de uso.",
  "Consulta encerrada: a resposta correta continua sendo 'bora'.",
  "Os gêmeos foram detectados tentando enrolar.",
  "Aviso: depois de 3 cliques, vocês pagam sobremesa também.",
  "Não existe opção de desistência no contrato de amizade."
];

let clickCount = 0;

thinkingButton.addEventListener("click", () => {
  thinkingMessage.textContent = messages[clickCount % messages.length];
  clickCount += 1;

  thinkingButton.animate(
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-4deg)" },
      { transform: "rotate(4deg)" },
      { transform: "rotate(0deg)" }
    ],
    { duration: 320 }
  );
});