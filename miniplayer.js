const modal = document.getElementById("modal");
const video = document.getElementById("video");

function abrirTrailer(id) {
  if (!modal || !video) return;

// abre o trailer do YouTube no iframe
  video.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

// exibe o modal na tela
  modal.style.display = "flex";
  modal.style.zIndex = "9999";
}

// fecha o modal ao clicar fora do vídeo
if (modal) {
  modal.addEventListener("click", function (e) {
    if (e.target.id === "modal") {
      this.style.display = "none";

      if (video) video.src = "";
    }
  });
}