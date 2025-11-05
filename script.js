  const slider = document.querySelector(".product-slider");
  const track = document.querySelector(".product-track");
  let pauseTimer; // Variável para controlar o tempo

  // --- 1. DUPLICAÇÃO PARA O EFEITO INFINITO ---
  const initialItems = Array.from(track.children);
  initialItems.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });

  // --- 2. NOVA LÓGICA: TOGGLE INTELIGENTE (PAUSAR/DESPAUSAR) ---
  slider.addEventListener('click', () => {
    // Pega o estado atual da animação (se está 'running' ou 'paused')
    const currentState = window.getComputedStyle(track).animationPlayState;

    if (currentState === 'running') {
      // SE ESTIVER RODANDO: Pausa a animação e define o timer para voltar
      track.style.animationPlayState = 'paused';
      console.log("Animação pausada. Um timer de 10s foi iniciado.");

      // Limpa qualquer timer antigo para garantir
      clearTimeout(pauseTimer);

      // Define um novo timer para retomar a animação automaticamente
      pauseTimer = setTimeout(() => {
        track.style.animationPlayState = 'running';
        console.log("Animação retomada automaticamente após 5 segundos.");
      }, 5000); // 5 segundos

    } else {
      // SE JÁ ESTIVER PAUSADO: Retoma a animação imediatamente
      track.style.animationPlayState = 'running';
      console.log("Animação retomada por um segundo clique.");

      // Cancela o timer, pois o usuário decidiu retomar manualmente
      clearTimeout(pauseTimer);
    }
  });


document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("productTrack");
  let draggedCard = null;

  track.querySelectorAll(".product-card").forEach(card => {
    card.draggable = true;

    card.addEventListener("dragstart", () => {
      draggedCard = card;
      card.style.opacity = "0.4";
    });

    card.addEventListener("dragend", () => {
      card.style.opacity = "1";
      draggedCard = null;
    });

    card.addEventListener("dragover", e => e.preventDefault());

    card.addEventListener("drop", e => {
      e.preventDefault();
      const targetCard = e.target.closest(".product-card");
      if (targetCard && targetCard !== draggedCard) {
        const draggedNext = draggedCard.nextSibling;
        const targetNext = targetCard.nextSibling;

        // Troca de posição entre os dois cards
        track.insertBefore(draggedCard, targetNext);
        track.insertBefore(targetCard, draggedNext);
      }
    });
  });
});





