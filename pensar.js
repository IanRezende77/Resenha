    const contador = document.getElementById("contador");
    const mensagem = document.getElementById("mensagem");
    const recusar = document.getElementById("recusar");
    const card = document.getElementById("card");

    const mensagens = [
      "Primeiro aviso: pensar demais cansa e o rolê continua sendo inevitável.",
      "Segundo aviso: a taxa agora inclui batata frita.",
      "Terceiro aviso: o sistema avisou que desculpas não serão aceitas.",
      "Quarto aviso: Davi e Luan foram oficialmente convocados.",
      "Último aviso: clicar de novo confirma que vocês pagam o lanche."
    ];

    let tempo = 10;
    let cliques = 0;

    const intervalo = setInterval(() => {
      tempo--;

      contador.textContent = `00:${String(Math.max(tempo, 0)).padStart(2, "0")}`;

      if (tempo <= 5 && tempo > 0) {
        contador.style.color = "#fb7185";
      }

      if (tempo <= 0) {
        clearInterval(intervalo);
        contador.textContent = "TAXA ATIVA";
        mensagem.textContent =
          "Pronto. A taxa de enrolação foi aplicada: vocês pagam o lanche.";

        card.classList.add("explodir");

        setTimeout(() => {
          card.classList.remove("explodir");
        }, 500);
      }
    }, 1000);

    recusar.addEventListener("click", () => {
      mensagem.textContent = mensagens[cliques % mensagens.length];
      cliques++;

      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");

      recusar.textContent =
        cliques >= 4
          ? "Aceitar é mais barato"
          : `Pensar mais (${cliques})`;

      if (cliques >= 5) {
        recusar.disabled = true;
        recusar.style.opacity = "0.55";
        recusar.style.cursor = "not-allowed";
        mensagem.textContent =
          "Limite de enrolação atingido. Agora só existe uma opção: aceitar o rolê.";
      }
    });