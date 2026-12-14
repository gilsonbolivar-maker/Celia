// Prazo final do álbum: 10 dias a partir da criação (14/12/2026 -> 24/12/2026, 23:59:59 horário de Brasília)
const DATA_LIMITE = new Date("2026-12-24T23:59:59-03:00");

function formatarDataLimite(data) {
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

document.getElementById("data-limite").textContent = formatarDataLimite(DATA_LIMITE);

function atualizarContagem() {
  const agora = new Date();
  const diff = DATA_LIMITE - agora;

  if (diff <= 0) {
    document.getElementById("countdown").hidden = true;
    document.querySelector(".aviso").hidden = true;
    document.getElementById("galeria").hidden = true;
    document.getElementById("encerrado").hidden = false;
    clearInterval(timer);
    return;
  }

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = dias;
  document.getElementById("cd-hours").textContent = String(horas).padStart(2, "0");
  document.getElementById("cd-minutes").textContent = String(minutos).padStart(2, "0");
  document.getElementById("cd-seconds").textContent = String(segundos).padStart(2, "0");
}

const timer = setInterval(atualizarContagem, 1000);
atualizarContagem();

// Monta a galeria a partir de fotos/manifest.json (lista de nomes de arquivo dentro da pasta fotos/)
fetch("fotos/manifest.json?v=" + Date.now(), { cache: "no-store" })
  .then((r) => r.json())
  .then((lista) => {
    const galeria = document.getElementById("galeria");

    if (!lista.length) {
      galeria.innerHTML = '<p class="vazio">Ainda não há fotos no álbum. Volte em breve!</p>';
      return;
    }

    galeria.innerHTML = lista
      .map((nome) => `
        <div class="foto">
          <img src="fotos/${nome}" alt="Foto do sítio de Celia" loading="lazy" data-full="fotos/${nome}">
          <a class="baixar" href="fotos/${nome}" download>⬇ Baixar foto</a>
        </div>
      `)
      .join("");

    galeria.querySelectorAll(".foto img").forEach((img) => {
      img.addEventListener("click", () => abrirLightbox(img.dataset.full));
    });
  })
  .catch(() => {
    document.getElementById("galeria").innerHTML =
      '<p class="vazio">Não foi possível carregar as fotos.</p>';
  });

// Lightbox: amplia a foto ao clicar, com botão de baixar
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxBaixar = document.getElementById("lightbox-baixar");
const lightboxFechar = document.getElementById("lightbox-fechar");

function abrirLightbox(src) {
  lightboxImg.src = src;
  lightboxBaixar.href = src;
  lightbox.hidden = false;
}

function fecharLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

lightboxFechar.addEventListener("click", fecharLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) fecharLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharLightbox();
});
