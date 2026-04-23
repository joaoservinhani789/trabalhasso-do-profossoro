// FAVORITAR
function favoritar(botao) {
  if (botao.classList.contains("favoritado")) {
    botao.classList.remove("favoritado");
    botao.textContent = "⭐ Favoritar";
  } else {
    botao.classList.add("favoritado");
    botao.textContent = "❤️ Favoritado!";
  }
}

// PIPOCAS FLUTUANDO
function criarPipoca() {
  const pipoca = document.createElement("div");
  pipoca.classList.add("pipoca");
  pipoca.textContent = "🍿";
  pipoca.style.left = Math.random() * 100 + "vw";
  pipoca.style.fontSize = (Math.random() * 20 + 10) + "px";
  pipoca.style.animationDuration = (Math.random() * 4 + 4) + "s";
  document.body.appendChild(pipoca);

  setTimeout(() => {
    pipoca.remove();
  }, 8000);
}

setInterval(criarPipoca, 800);